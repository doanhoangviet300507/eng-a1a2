/**
 * AI-03 (bản sớm): mọi từ tiếng Anh trong bài phải thuộc danh sách từ cho phép,
 * cộng tên riêng Việt Nam và biến thể đơn giản (số nhiều -s/-es, rút gọn I'm/he's...).
 */
import type { Lesson } from "./lesson-schema";

export const PROPER_NAMES = new Set(
  [
    "Lan",
    "Minh",
    "Nam",
    "Mai",
    "Hoa",
    "Hung",
    "Linh",
    "Tuan",
    "Thao",
    "Anh",
    "Duc",
    "Trang",
    "Vietnam",
    "Hanoi",
    "Da",
    "Nang",
    "Hue",
    "Saigon",
    "Ho",
    "Chi",
    "City",
    "Can",
    "Tho",
    "Hai",
    "Phong",
  ].map((s) => s.toLowerCase()),
);

const CONTRACTIONS: Record<string, string[]> = {
  "i'm": ["i", "am"],
  "he's": ["he", "is"],
  "she's": ["she", "is"],
  "it's": ["it", "is"],
  "you're": ["you", "are"],
  "we're": ["we", "are"],
  "they're": ["they", "are"],
  "isn't": ["is", "not"],
  "aren't": ["are", "not"],
  "don't": ["do", "not"],
  "doesn't": ["does", "not"],
  "can't": ["can", "not"],
};

export function buildAllowedSet(words: string[]): Set<string> {
  const s = new Set<string>();
  for (const w of words) for (const t of w.toLowerCase().split(/\s+/)) s.add(t);
  return s;
}

export function collectEnglish(lesson: Lesson): string[] {
  const out: string[] = [];
  for (const sl of lesson.slides) {
    switch (sl.type) {
      case "title":
        if (sl.subheading_en) out.push(sl.subheading_en);
        break;
      case "example":
        for (const e of sl.examples) {
          out.push(e.en);
          if (e.audio) out.push(e.audio.text);
        }
        break;
      case "say_it":
        for (const s of sl.sentences) out.push(s.text);
        break;
      case "exercise": {
        const x = sl.exercise;
        if (x.kind === "mcq") {
          if (x.sentence_en) out.push(x.sentence_en);
          out.push(...x.options);
        }
        if (x.kind === "fill_blank") {
          out.push(x.sentence_en.replace("___", " "));
          out.push(...x.accepted_answers);
        }
        if (x.kind === "translate_vi_en") out.push(...x.reference_answers);
        break;
      }
      default:
        break;
    }
  }
  return out;
}

export function findDisallowedWords(
  lesson: Lesson,
  allowed: Set<string>,
): string[] {
  const bad = new Set<string>();
  const ok = (t: string) =>
    allowed.has(t) ||
    PROPER_NAMES.has(t) ||
    (t.endsWith("es") && allowed.has(t.slice(0, -2))) ||
    (t.endsWith("s") && allowed.has(t.slice(0, -1)));
  for (const text of collectEnglish(lesson)) {
    const tokens = text
      .toLowerCase()
      .replace(/[’]/g, "'")
      .replace(/[^a-z' ]+/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    for (const tok of tokens) {
      const parts = CONTRACTIONS[tok] ?? [tok];
      for (const p of parts) if (!ok(p)) bad.add(p);
    }
  }
  return [...bad].sort();
}
