// Dữ liệu giả chạy trong trình duyệt. Xóa file này khi backend xong.
import { Lesson } from "@/schemas/lesson";
import intro from "@/samples/ui/gioi-thieu-ban-than.json";
import coffee from "@/samples/ui/di-ca-phe.json";
import time from "@/samples/ui/in-on-at.json";
import { read, write } from "@/lib/storage";
import { Api, ApiError, LessonSummary, MAX_TOPIC, Mistake } from "./types";

export const samples = [intro, coffee, time].map((l) => Lesson.parse(l));
const keywords: Record<string, RegExp> = {
  "gioi-thieu-ban-than": /gioi thieu|ban than|to be|\bam\b|ten/,
  "di-ca-phe": /ca phe|coffee|goi mon|do uong|quan/,
  "in-on-at": /\bin\b|\bon\b|\bat\b|gioi tu|thoi gian/,
};
export const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
const offTopic = /\bcode\b|lap trinh|\btoan\b|giai phuong trinh|tam su|buon qua|ignore (all|previous)/;

export function createMockApi(delay = 1400): Api {
  const wait = (ms = delay / 6) => new Promise((r) => setTimeout(r, ms));
  const today = () => new Date().toLocaleDateString("sv");
  const quota = () => {
    const q = read("gs.quota", { day: today(), used: 0 });
    return q.day === today() ? q : { day: today(), used: 0 };
  };
  const history = () => read<LessonSummary[]>("gs.lessons", []);
  const mistakes = () => read<Mistake[]>("gs.mistakes", []);
  const find = (id: string) => {
    const l = samples.find((s) => s.id === id);
    if (!l) throw new ApiError("not_found");
    return l;
  };
  const touch = (id: string, reached: number) => {
    const l = find(id);
    const old = history().find((h) => h.id === id);
    const item = { id, title: l.title, topic: l.topic, total: l.slides.length,
      reached: Math.max(reached, old?.reached ?? 0), updatedAt: new Date().toISOString() };
    write("gs.lessons", [item, ...history().filter((h) => h.id !== id)]);
  };

  return {
    async createLesson(topic) {
      const t = topic.trim();
      if (t.length > MAX_TOPIC) throw new ApiError("too_long");
      const q = quota();
      if (q.used >= 15) throw new ApiError("rate_limited");
      await wait(delay);
      const p = plain(t);
      if (offTopic.test(p)) throw new ApiError("off_topic");
      const hit = samples.find((s) => plain(s.topic) === p) ?? samples.find((s) => keywords[s.id]!.test(p));
      if (!hit) throw new ApiError("unavailable");
      write("gs.quota", { day: q.day, used: q.used + 1 });
      touch(hit.id, 1);
      return hit;
    },
    async getLesson(id) { await wait(); return find(id); },
    async listLessons() { return history(); },
    async saveProgress(id, reached) { touch(id, reached); },
    async addMistake(lessonId, exercise) {
      const id = `${lessonId}:${JSON.stringify(exercise)}`;
      const m = { id, lessonId, lessonTitle: find(lessonId).title, exercise, createdAt: new Date().toISOString() };
      write("gs.mistakes", [m, ...mistakes().filter((x) => x.id !== id)]);
    },
    async listMistakes() { return mistakes(); },
    async resolveMistake(id) { write("gs.mistakes", mistakes().filter((m) => m.id !== id)); },
    async sendFeedback(lessonId, rating, note) {
      write("gs.feedback", [...read<unknown[]>("gs.feedback", []), { lessonId, rating, note }]);
    },
    async getQuota() { return { used: quota().used, limit: 15 }; },
    async getUser() { return read("gs.user", null); },
    async signInWithEmail(email) { await wait(); write("gs.user", { email }); },
    async signInWithGoogle() { await wait(); write("gs.user", { email: "nguoi.hoc@example.com" }); },
    async signOut() { write("gs.user", null); },
  };
}
