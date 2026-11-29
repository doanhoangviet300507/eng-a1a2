"use client";

import { useSearchParams } from "next/navigation";
import { parseLesson } from "@/lib/lesson-schema";
import sample from "@/samples/lesson_a1_to_be_intro.json";
import broken from "@/samples/invalid/missing_exercise.json";
import { LessonPlayer } from "@/components/slides/LessonPlayer";
import { LessonError } from "@/components/slides/LessonError";

export function Preview() {
  const wantBroken = useSearchParams().get("broken");
  const result = parseLesson(wantBroken ? broken : sample);

  return result.ok ? (
    <LessonPlayer lesson={result.lesson} />
  ) : (
    <LessonError errors={result.errors} />
  );
}
