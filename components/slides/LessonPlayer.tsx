"use client";

import { useState } from "react";
import Link from "next/link";
import type { Lesson, Slide } from "@/lib/lesson-schema";
import { AudioButton } from "./AudioButton";
import { ExerciseView } from "./ExerciseView";

function SlideView({
  slide,
  onAnswered,
}: {
  slide: Slide;
  onAnswered: (ok: boolean) => void;
}) {
  switch (slide.type) {
    case "title":
      return (
        <>
          <h1>{slide.heading_vi}</h1>
          {slide.subheading_en && <p className="en">{slide.subheading_en}</p>}
          <p className="note">🎯 {slide.goal_vi}</p>
        </>
      );
    case "explain":
      return (
        <>
          <h2>{slide.heading_vi}</h2>
          <p>{slide.body_vi}</p>
          {slide.pattern_table && (
            <table className="pattern">
              <tbody>
                {slide.pattern_table.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((c) => (
                      <td key={c}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {slide.common_mistake_vi && (
            <p className="note">⚠️ {slide.common_mistake_vi}</p>
          )}
        </>
      );
    case "example":
      return (
        <>
          <h2>{slide.heading_vi}</h2>
          {slide.examples.map((ex) => (
            <div
              key={ex.en}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              {ex.audio && (
                <AudioButton text={ex.audio.text} src={ex.audio.storage_path} />
              )}
              <div>
                <div className="en">{ex.en}</div>
                <div className="vi">{ex.vi}</div>
              </div>
            </div>
          ))}
        </>
      );
    case "exercise":
      return <ExerciseView exercise={slide.exercise} onAnswered={onAnswered} />;
    case "say_it":
      return (
        <>
          <h2>{slide.heading_vi}</h2>
          <p className="muted">
            Bấm nghe, rồi đọc to theo. (Thu âm và so khớp giọng là tính năng
            GĐ3.)
          </p>
          {slide.sentences.map((s) => (
            <div
              key={s.text}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <AudioButton text={s.text} src={s.storage_path} />
              <span className="en">{s.text}</span>
            </div>
          ))}
        </>
      );
    case "summary":
      return (
        <>
          <h2>{slide.heading_vi}</h2>
          <ul>
            {slide.points_vi.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </>
      );
  }
}

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState<Record<string, boolean>>({});
  const slide = lesson.slides[i]!;
  const total = lesson.slides.length;
  const isExercise = slide.type === "exercise";
  const done = i === total - 1;
  const score = Object.values(answered).filter(Boolean).length;

  return (
    <div data-testid="lesson-player">
      <div className="progress" aria-label={`Slide ${i + 1}/${total}`}>
        <span style={{ width: `${((i + 1) / total) * 100}%` }} />
      </div>
      <div className="card" key={slide.id}>
        <SlideView
          slide={slide}
          onAnswered={(ok) => setAnswered((a) => ({ ...a, [slide.id]: ok }))}
        />
      </div>
      <div className="nav">
        <button type="button" onClick={() => setI(i - 1)} disabled={i === 0}>
          ← Trước
        </button>
        <span className="muted">
          {i + 1} / {total}
        </span>
        {done ? (
          <Link className="btn primary" href="/" data-testid="lesson-finish">
            Xong ✓ {score}/3
          </Link>
        ) : (
          <button
            type="button"
            className="primary"
            onClick={() => setI(i + 1)}
            disabled={isExercise && !(slide.id in answered)}
            data-testid="next-slide"
          >
            Tiếp →
          </button>
        )}
      </div>
    </div>
  );
}
