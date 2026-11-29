"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Lesson } from "@/schemas/lesson";
import { api } from "@/lib/api";
import type { Answer } from "@/lib/grade";
import ExerciseSlide from "./slides/ExerciseSlide";
import { Examples, Explain, Intro, Summary } from "./slides/TheorySlides";
import Feedback from "./Feedback";
import { Left, Right } from "./icons";

export default function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [answers, setAnswers] = useState<Record<number, { a: Answer; ok: boolean }>>({});
  const total = lesson.slides.length;
  const slide = lesson.slides[i]!;
  const card = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback((step: 1 | -1) => {
    setDir(step > 0 ? "next" : "prev");
    setI((v) => Math.min(total - 1, Math.max(0, v + step)));
  }, [total]);
  const first = useRef(true);
  useEffect(() => {
    api.saveProgress(lesson.id, i + 1).catch(() => {});
    if (first.current) { first.current = false; return; }
    card.current?.focus();
  }, [i, lesson.id]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).matches("input,textarea")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [go]);

  const results = Object.values(answers);
  const exercises = lesson.slides.filter((s) => s.type === "quiz" || s.type === "fill" || s.type === "arrange").length;

  return (
    <div className="player">
      <div className="player-head">
        <h1>{lesson.title}</h1>
        <span className="count">{i + 1}/{total}</span>
      </div>
      <div className="progress" role="progressbar" aria-label="Tiến độ bài học" aria-valuemin={1} aria-valuemax={total} aria-valuenow={i + 1}>
        {lesson.slides.map((_, k) => <i key={k} className={k <= i ? "on" : ""} />)}
      </div>
      <div key={i} ref={card} tabIndex={-1} className={`card slide ${dir}`}
        onTouchStart={(e) => (touchX.current = e.touches[0]!.clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0]!.clientX - (touchX.current ?? 0);
          if (Math.abs(d) > 70) go(d < 0 ? 1 : -1);
        }}>
        {slide.type === "intro" && <Intro s={slide} />}
        {slide.type === "explain" && <Explain s={slide} />}
        {slide.type === "examples" && <Examples s={slide} />}
        {(slide.type === "quiz" || slide.type === "fill" || slide.type === "arrange") && (
          <ExerciseSlide s={slide} initial={answers[i]?.a} onAnswer={(a, ok) => {
            setAnswers((v) => ({ ...v, [i]: { a, ok: v[i]?.ok === false ? false : ok } }));
            if (!ok) api.addMistake(lesson.id, slide).catch(() => {});
          }} />
        )}
        {slide.type === "summary" && (
          <>
            <Summary s={slide} />
            {results.length > 0 && <p className="score">Bạn làm đúng ngay lần đầu {results.filter((r) => r.ok).length}/{exercises} bài tập.</p>}
            <Feedback lessonId={lesson.id} />
          </>
        )}
      </div>
      <div className="player-nav">
        <button onClick={() => go(-1)} disabled={i === 0}><Left />Quay lại</button>
        {i < total - 1
          ? <button className="primary" onClick={() => go(1)}>Tiếp theo<Right /></button>
          : <Link className="primary button" href="/">Học bài mới</Link>}
      </div>
    </div>
  );
}
