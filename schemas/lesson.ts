// Hợp đồng dữ liệu giữa frontend và backend. AI sinh bài phải trả đúng cấu trúc này.
import { z } from "zod";

const text = z.string().min(1);
/** Một mảnh câu tiếng Anh: chữ, nghĩa tiếng Việt, vai trò trong câu (để tô màu). */
export const Chunk = z.object({ en: text, vi: text, role: z.enum(["who", "verb", "rest"]) });
export const Sentence = z.object({ chunks: z.array(Chunk).min(1), vi: text, audioUrl: z.string().optional() });

export const Slide = z.discriminatedUnion("type", [
  z.object({ type: z.literal("intro"), title: text, goals: z.array(text).min(1).max(4) }),
  z.object({ type: z.literal("explain"), title: text, body: text, tip: text.optional(), imageUrl: z.string().optional() }),
  z.object({ type: z.literal("examples"), title: text, sentences: z.array(Sentence).min(1).max(4), imageUrl: z.string().optional() }),
  z.object({ type: z.literal("quiz"), question: text, options: z.array(text).min(2).max(4), answer: z.number().int().min(0), why: text }),
  z.object({ type: z.literal("fill"), prompt: text, before: z.string(), after: z.string(), accept: z.array(text).min(1), why: text }),
  z.object({ type: z.literal("arrange"), prompt: text, words: z.array(text).min(2), why: text }), // words theo đúng thứ tự
  z.object({ type: z.literal("summary"), title: text, points: z.array(text).min(1).max(5) }),
]);

export const Lesson = z
  .object({ id: text, version: z.literal("lesson.ui.v1"), topic: text, title: text, slides: z.array(Slide).min(6).max(8) })
  .superRefine((l, ctx) => {
    l.slides.forEach((s, i) => {
      if (s.type === "quiz" && s.answer >= s.options.length)
        ctx.addIssue({ code: "custom", path: ["slides", i, "answer"], message: "answer nằm ngoài options" });
    });
  });

export type Chunk = z.infer<typeof Chunk>;
export type Sentence = z.infer<typeof Sentence>;
export type Slide = z.infer<typeof Slide>;
export type Lesson = z.infer<typeof Lesson>;
export type Exercise = Extract<Slide, { type: "quiz" | "fill" | "arrange" }>;
