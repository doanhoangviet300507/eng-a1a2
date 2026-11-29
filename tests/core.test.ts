import { describe, expect, it } from "vitest";
import { createMockApi, samples } from "@/lib/api/mock";
import { isCorrect, rightAnswer, shuffle } from "@/lib/grade";
import { Lesson } from "@/schemas/lesson";
import type { Exercise } from "@/schemas/lesson";

const exercises = samples.flatMap((l) => l.slides).filter((s): s is Exercise => ["quiz", "fill", "arrange"].includes(s.type));

describe("schema và chấm bài", () => {
  it("bài mẫu hợp lệ", () => samples.forEach((l) => expect(Lesson.safeParse(l).success).toBe(true)));
  it("từ chối đáp án ngoài danh sách", () => {
    const bad = structuredClone(samples[0]!);
    const q = bad.slides.find((s) => s.type === "quiz")!;
    if (q.type === "quiz") q.answer = 9;
    expect(Lesson.safeParse(bad).success).toBe(false);
  });
  it("đáp án đúng được chấm đúng", () => exercises.forEach((e) => {
    const a = e.type === "quiz" ? e.answer : e.type === "fill" ? ` ${rightAnswer(e).toUpperCase()}. ` : e.words;
    expect(isCorrect(e, a)).toBe(true);
  }));
  it("đáp án sai bị chấm sai", () => exercises.forEach((e) =>
    expect(isCorrect(e, e.type === "quiz" ? -1 : e.type === "fill" ? "zzz" : [...e.words].reverse())).toBe(false)));
  it("xáo từ không ra sẵn đáp án", () => {
    const w = ["I", "am", "here"];
    expect(shuffle(w).map((i) => w[i])).not.toEqual(w);
    expect([...shuffle(w)].sort()).toEqual([0, 1, 2]);
  });
});
describe("API giả", () => {
  const api = createMockApi(0);
  it("tạo bài và trừ lượt", async () => {
    expect((await api.createLesson("Phân biệt in/on/at")).id).toBe("in-on-at");
    expect((await api.getQuota()).used).toBe(1);
  });
  it.each([["viết code python", "off_topic"], ["x".repeat(301), "too_long"], ["thì quá khứ", "unavailable"]])("lỗi %s", async (t, code) =>
    await expect(api.createLesson(t)).rejects.toMatchObject({ code }));
  it("chặn khi hết lượt", async () => {
    for (let i = 0; i < 14; i++) await api.createLesson("cà phê");
    await expect(api.createLesson("cà phê")).rejects.toMatchObject({ code: "rate_limited" });
  });
});
