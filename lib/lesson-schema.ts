/**
 * AI-01 — Schema bài học lesson.v1 (dùng chung FE ↔ AI ↔ BE ↔ QA).
 * Nguồn chân lý: file này. schemas/lesson.v1.json phải khớp (CI kiểm tra bằng scripts/validate-samples.ts).
 * Đóng băng: 17:00 02/12/2026 (quyết định D5). Sau mốc đó mọi thay đổi → lesson.v2 + ghi chú tương thích.
 */
import { z } from "zod";

export const LESSON_SCHEMA_VERSION = "1.0.0" as const;

const audio = z
  .object({
    /** Câu tiếng Anh được đọc — phải khớp 100% chữ hiển thị (checklist BA-03). */
    text: z.string().min(1).max(200),
    /** Đường dẫn trong Supabase Storage; null khi chưa sinh TTS. */
    storage_path: z.string().nullable(),
  })
  .strict();

const example = z
  .object({
    en: z.string().min(1).max(120),
    vi: z.string().min(1).max(160),
    audio: audio.optional(),
  })
  .strict();

const titleSlide = z
  .object({
    type: z.literal("title"),
    id: z.string(),
    heading_vi: z.string().min(1).max(80),
    subheading_en: z.string().max(80).optional(),
    goal_vi: z.string().min(1).max(160),
  })
  .strict();

const explainSlide = z
  .object({
    type: z.literal("explain"),
    id: z.string(),
    heading_vi: z.string().min(1).max(80),
    body_vi: z.string().min(1).max(600),
    /** Bảng mẫu câu, ví dụ: [["I","am"],["He/She/It","is"]] */
    pattern_table: z
      .array(z.array(z.string().max(40)).min(2).max(4))
      .max(8)
      .optional(),
    common_mistake_vi: z.string().max(300).optional(),
  })
  .strict();

const exampleSlide = z
  .object({
    type: z.literal("example"),
    id: z.string(),
    heading_vi: z.string().min(1).max(80),
    examples: z.array(example).min(1).max(5),
  })
  .strict();

const mcq = z
  .object({
    kind: z.literal("mcq"),
    prompt_vi: z.string().min(1).max(200),
    sentence_en: z.string().max(120).optional(),
    options: z.array(z.string().min(1).max(60)).min(2).max(4),
    answer_index: z.number().int().min(0).max(3),
    explanation_vi: z.string().min(1).max(300),
  })
  .strict()
  .refine((q) => q.answer_index < q.options.length, {
    message: "answer_index vượt quá số lựa chọn",
  });

const fillBlank = z
  .object({
    kind: z.literal("fill_blank"),
    prompt_vi: z.string().min(1).max(200),
    /** Dùng đúng một "___" làm chỗ trống. */
    sentence_en: z
      .string()
      .regex(/^[^_]*___[^_]*$/, "Câu phải có đúng một chỗ trống ___"),
    accepted_answers: z.array(z.string().min(1).max(40)).min(1).max(5),
    explanation_vi: z.string().min(1).max(300),
  })
  .strict();

const translate = z
  .object({
    kind: z.literal("translate_vi_en"),
    prompt_vi: z.string().min(1).max(200),
    source_vi: z.string().min(1).max(160),
    reference_answers: z.array(z.string().min(1).max(160)).min(1).max(5),
    explanation_vi: z.string().min(1).max(300),
  })
  .strict();

export const exerciseSchema = z.union([mcq, fillBlank, translate]);

const exerciseSlide = z
  .object({
    type: z.literal("exercise"),
    id: z.string(),
    exercise: exerciseSchema,
  })
  .strict();

const sayItSlide = z
  .object({
    type: z.literal("say_it"),
    id: z.string(),
    heading_vi: z.string().min(1).max(80),
    sentences: z.array(audio).min(1).max(4),
  })
  .strict();

const summarySlide = z
  .object({
    type: z.literal("summary"),
    id: z.string(),
    heading_vi: z.string().min(1).max(80),
    points_vi: z.array(z.string().min(1).max(160)).min(1).max(5),
  })
  .strict();

export const slideSchema = z.discriminatedUnion("type", [
  titleSlide,
  explainSlide,
  exampleSlide,
  exerciseSlide,
  sayItSlide,
  summarySlide,
]);

export const lessonSchema = z
  .object({
    schema_version: z.literal(LESSON_SCHEMA_VERSION),
    lesson_key: z.string().regex(/^[a-z0-9_]+$/),
    level: z.enum(["A1", "A2"]),
    topic_id: z.string().regex(/^T\d{2}$/),
    grammar_point_id: z.string().regex(/^G\d{3}$/),
    title_vi: z.string().min(1).max(80),
    estimated_minutes: z.number().int().min(3).max(15),
    slides: z.array(slideSchema).min(6).max(8),
    meta: z
      .object({
        prompt_version: z.string(),
        model: z.string(),
        source_chunk_ids: z.array(z.string()),
        authored_by: z.enum(["ai", "human"]),
      })
      .strict(),
  })
  .strict()
  .superRefine((lesson, ctx) => {
    const ids = lesson.slides.map((s) => s.id);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({ code: "custom", message: "id slide bị trùng" });
    }
    if (lesson.slides[0]?.type !== "title") {
      ctx.addIssue({ code: "custom", message: "Slide đầu tiên phải là title" });
    }
    const exerciseCount = lesson.slides.filter(
      (s) => s.type === "exercise",
    ).length;
    if (exerciseCount !== 3) {
      ctx.addIssue({
        code: "custom",
        message: `Cần đúng 3 slide bài tập, đang có ${exerciseCount}`,
      });
    }
  });

export type Lesson = z.infer<typeof lessonSchema>;
export type Slide = z.infer<typeof slideSchema>;
export type Exercise = z.infer<typeof exerciseSchema>;

export function parseLesson(
  input: unknown,
): { ok: true; lesson: Lesson } | { ok: false; errors: string[] } {
  const r = lessonSchema.safeParse(input);
  if (r.success) return { ok: true, lesson: r.data };
  return {
    ok: false,
    errors: r.error.issues.map(
      (i) => `${i.path.join(".") || "(gốc)"}: ${i.message}`,
    ),
  };
}
