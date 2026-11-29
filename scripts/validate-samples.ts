/**
 * AI-01 / QA-04 (sớm): kiểm tra
 *  1) schemas/lesson.v1.json khớp với lib/lesson-schema.ts (sinh lại và so sánh),
 *  2) mọi file samples/*.json hợp lệ với cả zod và JSON Schema (ajv),
 *  3) mọi file samples/invalid/*.json bị từ chối.
 * Chạy: npm run validate:samples   (thêm --write để ghi lại JSON Schema)
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import Ajv from "ajv";
import { zodToJsonSchema } from "zod-to-json-schema";
import { lessonSchema, parseLesson } from "../lib/lesson-schema";
import { buildAllowedSet, findDisallowedWords } from "../lib/vocab-check";

const root = join(__dirname, "..");
const schemaPath = join(root, "schemas", "lesson.v1.json");

const generated = {
  ...zodToJsonSchema(lessonSchema, { name: "Lesson", $refStrategy: "none" }),
  $id: "https://schemas.eng-a1a2.local/lesson.v1.json",
  title: "lesson.v1",
  description:
    "Schema bài học v1. Ràng buộc chéo (đúng 3 bài tập, slide đầu là title, id không trùng) chỉ kiểm tra ở zod — xem lib/lesson-schema.ts.",
};
const generatedText = JSON.stringify(generated, null, 2) + "\n";

let failed = false;

if (process.argv.includes("--write")) {
  writeFileSync(schemaPath, generatedText);
  console.log("Đã ghi", schemaPath);
} else if (
  !existsSync(schemaPath) ||
  readFileSync(schemaPath, "utf8") !== generatedText
) {
  console.error(
    "✗ schemas/lesson.v1.json lệch với lib/lesson-schema.ts — chạy: npm run validate:samples -- --write",
  );
  failed = true;
}

const ajv = new Ajv({ allErrors: true, strict: false });
const validateJson = ajv.compile(generated);

// Danh sách từ cho phép từ BA-01 (cột word của vocab_items.csv)
const vocabCsv = readFileSync(
  join(root, "data", "curriculum", "vocab_items.csv"),
  "utf8",
)
  .trim()
  .split("\n")
  .slice(1);
const allowed = buildAllowedSet(vocabCsv.map((l) => l.split(",")[1] ?? ""));

const check = (dir: string, expectValid: boolean) => {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".json"))) {
    const data: unknown = JSON.parse(readFileSync(join(dir, f), "utf8"));
    const z = parseLesson(data);
    const j = validateJson(data);
    const ok = z.ok && j;
    if (ok === expectValid) {
      console.log(`✓ ${f} — ${expectValid ? "hợp lệ" : "bị từ chối đúng"}`);
      if (expectValid && z.ok) {
        const bad = findDisallowedWords(z.lesson, allowed);
        if (bad.length) {
          failed = true;
          console.error(
            `✗ ${f} — từ ngoài danh sách cho phép: ${bad.join(", ")}`,
          );
        } else
          console.log(
            `✓ ${f} — mọi từ tiếng Anh thuộc danh sách từ cho phép (${allowed.size} từ)`,
          );
      }
    } else {
      failed = true;
      console.error(
        `✗ ${f} — mong đợi ${expectValid ? "hợp lệ" : "bị từ chối"}`,
      );
      if (!z.ok) console.error("   zod:", z.errors.join(" | "));
      if (!j) console.error("   ajv:", ajv.errorsText(validateJson.errors));
    }
  }
};

check(join(root, "samples"), true);
check(join(root, "samples", "invalid"), false);

if (failed) process.exit(1);
