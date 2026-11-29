"use client";

import { useState } from "react";
import type { Exercise } from "@/lib/lesson-schema";
import { gradeExercise, type GradeResult } from "@/lib/grade";

export function ExerciseView({
  exercise,
  onAnswered,
}: {
  exercise: Exercise;
  onAnswered: (correct: boolean) => void;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);

  const canSubmit =
    !result &&
    (exercise.kind === "mcq" ? choice !== null : text.trim().length > 0);

  const submit = () => {
    if (!canSubmit) return;
    const r = gradeExercise(
      exercise,
      exercise.kind === "mcq" ? (choice as number) : text,
    );
    setResult(r);
    onAnswered(r.correct);
  };

  return (
    <div data-testid={`exercise-${exercise.kind}`}>
      <p>{exercise.prompt_vi}</p>
      {exercise.kind === "mcq" && (
        <>
          {exercise.sentence_en && <p className="en">{exercise.sentence_en}</p>}
          <div className="options" role="group">
            {exercise.options.map((o, i) => (
              <button
                key={o}
                type="button"
                className="option"
                aria-pressed={choice === i}
                disabled={!!result}
                onClick={() => setChoice(i)}
              >
                {o}
              </button>
            ))}
          </div>
        </>
      )}
      {exercise.kind === "fill_blank" && (
        <p className="en">{exercise.sentence_en}</p>
      )}
      {exercise.kind === "translate_vi_en" && (
        <p className="en">“{exercise.source_vi}”</p>
      )}
      {exercise.kind !== "mcq" && (
        <input
          type="text"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          value={text}
          disabled={!!result}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Gõ câu trả lời…"
          aria-label="Câu trả lời"
        />
      )}
      {!result && (
        <div style={{ marginTop: 12 }}>
          <button
            type="button"
            className="primary"
            disabled={!canSubmit}
            onClick={submit}
          >
            Kiểm tra
          </button>
        </div>
      )}
      {result && (
        <div
          className={result.correct ? "result-ok" : "result-bad"}
          role="status"
        >
          <strong>{result.correct ? "Đúng rồi! " : "Chưa đúng. "}</strong>
          {result.explanation_vi}
          {!result.correct && exercise.kind === "fill_blank" && (
            <div>
              Đáp án: <span className="en">{exercise.accepted_answers[0]}</span>
            </div>
          )}
          {!result.correct && exercise.kind === "translate_vi_en" && (
            <div>
              Đáp án gợi ý:{" "}
              <span className="en">{exercise.reference_answers[0]}</span>
            </div>
          )}
          {!result.correct && exercise.kind === "mcq" && (
            <div>
              Đáp án:{" "}
              <span className="en">
                {exercise.options[exercise.answer_index]}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
