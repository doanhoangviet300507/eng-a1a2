import { describe, expect, it } from "vitest";
import { gradeExercise, normalizeAnswer } from "./grade-v1";
import { parseLesson } from "./lesson-schema";
import sample from "../samples/lesson_a1_to_be_intro.json";

describe("normalizeAnswer", () => {
  it("bỏ hoa/thường, dấu câu và mở dạng rút gọn", () => {
    expect(normalizeAnswer("  I'm an Engineer. ")).toBe("i am an engineer");
    expect(normalizeAnswer("We’re from Vietnam!")).toBe("we are from vietnam");
  });
});

describe("gradeExercise trên bài mẫu to be", () => {
  const parsed = parseLesson(sample);
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  const exercises = parsed.lesson.slides.flatMap((s) =>
    s.type === "exercise" ? [s.exercise] : [],
  );
  const [mcq, fill, translate] = exercises;

  it("có đúng 3 bài tập", () => expect(exercises).toHaveLength(3));

  it("trắc nghiệm", () => {
    expect(gradeExercise(mcq!, 1).correct).toBe(true);
    expect(gradeExercise(mcq!, 0).correct).toBe(false);
  });

  it("điền chỗ trống", () => {
    expect(gradeExercise(fill!, " Are ").correct).toBe(true);
    expect(gradeExercise(fill!, "is").correct).toBe(false);
  });

  it("dịch câu: chấp nhận I'm, bắt lỗi thiếu am", () => {
    expect(gradeExercise(translate!, "I'm an engineer").correct).toBe(true);
    expect(gradeExercise(translate!, "I am an engineer.").correct).toBe(true);
    expect(gradeExercise(translate!, "I engineer").correct).toBe(false);
  });
});
