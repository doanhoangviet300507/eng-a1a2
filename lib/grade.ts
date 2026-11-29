import type { Exercise } from "./lesson-schema";

/** Chuẩn hóa câu trả lời để so khớp: bỏ hoa/thường, dấu câu cuối, khoảng trắng thừa, dạng rút gọn phổ biến. */
export function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/\bi'm\b/g, "i am")
    .replace(/\b(he|she|it)'s\b/g, "$1 is")
    .replace(/\b(you|we|they)'re\b/g, "$1 are")
    .replace(/[.!?,;:]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type GradeResult = { correct: boolean; explanation_vi: string };

/**
 * Chấm bài tập ở GĐ0 hoàn toàn bằng luật (không gọi LLM).
 * translate_vi_en: so khớp với reference_answers sau chuẩn hóa; chấm bằng AI là AI-08 (GĐ3).
 */
export function gradeExercise(
  ex: Exercise,
  answer: string | number,
): GradeResult {
  switch (ex.kind) {
    case "mcq":
      return {
        correct: answer === ex.answer_index,
        explanation_vi: ex.explanation_vi,
      };
    case "fill_blank": {
      const a = normalizeAnswer(String(answer));
      return {
        correct: ex.accepted_answers.some((x) => normalizeAnswer(x) === a),
        explanation_vi: ex.explanation_vi,
      };
    }
    case "translate_vi_en": {
      const a = normalizeAnswer(String(answer));
      return {
        correct: ex.reference_answers.some((x) => normalizeAnswer(x) === a),
        explanation_vi: ex.explanation_vi,
      };
    }
  }
}
