// Chấm bài ngay trên máy người học: không gọi AI, không tốn token.
import type { Exercise } from "@/schemas/lesson";

export const normalize = (s: string) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?]/g, "").replace(/\s+/g, " ").trim();

export type Answer = number | string | string[];

export function isCorrect(slide: Exercise, answer: Answer): boolean {
  switch (slide.type) {
    case "quiz": return answer === slide.answer;
    case "fill": return typeof answer === "string" && slide.accept.some((a) => normalize(a) === normalize(answer));
    case "arrange": return Array.isArray(answer) && normalize(answer.join(" ")) === normalize(slide.words.join(" "));
  }
}

export function rightAnswer(slide: Exercise): string {
  if (slide.type === "quiz") return slide.options[slide.answer] ?? "";
  if (slide.type === "fill") return slide.accept[0] ?? "";
  return slide.words.join(" ");
}

/** Xáo trộn ổn định theo nội dung, và không bao giờ trùng thứ tự đúng nếu còn cách khác. */
export function shuffle(words: string[]): number[] {
  const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const order = words.map((_, i) => i).sort((a, b) => hash(words[a]! + a) - hash(words[b]! + b));
  const same = order.every((i, k) => words[i] === words[k]);
  return same ? [...order.slice(1), order[0]!] : order;
}
