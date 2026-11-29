import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseLesson } from "./lesson-schema";
import { buildAllowedSet, findDisallowedWords } from "./vocab-check";
import sample from "../samples/lesson_a1_to_be_intro.json";

const csv = readFileSync(
  join(__dirname, "..", "data", "curriculum", "vocab_items.csv"),
  "utf8",
);
const allowed = buildAllowedSet(
  csv
    .trim()
    .split("\n")
    .slice(1)
    .map((l) => l.split(",")[1] ?? ""),
);

describe("findDisallowedWords", () => {
  it("bài mẫu không có từ ngoài danh sách", () => {
    const r = parseLesson(sample);
    if (!r.ok) throw new Error(r.errors.join());
    expect(findDisallowedWords(r.lesson, allowed)).toEqual([]);
  });

  it("bắt được từ khó ngoài danh sách", () => {
    const copy = structuredClone(sample) as typeof sample;
    copy.slides[2]!.examples![0]!.en = "I am an entrepreneur.";
    const r = parseLesson(copy);
    if (!r.ok) throw new Error(r.errors.join());
    expect(findDisallowedWords(r.lesson, allowed)).toEqual(["entrepreneur"]);
  });
});
