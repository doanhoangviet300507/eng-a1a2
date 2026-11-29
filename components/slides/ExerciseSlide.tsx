"use client";
import { useState } from "react";
import type { Exercise } from "@/schemas/lesson";
import { Answer, isCorrect, rightAnswer, shuffle } from "@/lib/grade";

type Props = { s: Exercise; initial?: Answer; onAnswer: (answer: Answer, correct: boolean) => void };

export default function ExerciseSlide({ s, initial, onAnswer }: Props) {
  const [done, setDone] = useState<Answer | undefined>(initial);
  const [typed, setTyped] = useState(typeof initial === "string" ? initial : "");
  const [picked, setPicked] = useState<number[]>([]);
  const checked = done !== undefined;
  const ok = checked && isCorrect(s, done);
  const submit = (a: Answer) => { setDone(a); onAnswer(a, isCorrect(s, a)); };
  const retry = () => { setDone(undefined); setTyped(""); setPicked([]); };

  return (
    <>
      <h2 lang={s.type === "quiz" ? "en" : "vi"}>{s.type === "quiz" ? s.question : s.prompt}</h2>

      {s.type === "quiz" && (
        <div className="options">
          {s.options.map((o, i) => {
            const mark = checked && done === i ? (ok ? "right" : "wrong") : "";
            return <button key={o} className={mark} disabled={checked} aria-pressed={done === i} onClick={() => submit(i)}>{o}</button>;
          })}
        </div>
      )}

      {s.type === "fill" && (
        <form className="fill" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) submit(typed); }}>
          <p lang="en">{s.before}{" "}
            <input aria-label="Chỗ trống" value={typed} disabled={checked} onChange={(e) => setTyped(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false} size={8} />{" "}
            {s.after}
          </p>
          {!checked && <button className="primary" disabled={!typed.trim()}>Kiểm tra</button>}
        </form>
      )}

      {s.type === "arrange" && (() => {
        const shown = checked && Array.isArray(done) ? done : picked.map((i) => s.words[i]!);
        return (
          <div lang="en">
            <div className="answer-line" aria-label="Câu của bạn">
              {shown.map((w, k) => <button key={k} className="word" disabled={checked} onClick={() => setPicked(picked.filter((_, j) => j !== k))}>{w}</button>)}
            </div>
            {!checked && (
              <>
                <div className="bank">
                  {shuffle(s.words).map((i) => <button key={i} className="word" disabled={picked.includes(i)} onClick={() => setPicked([...picked, i])}>{s.words[i]}</button>)}
                </div>
                <button className="primary" lang="vi" disabled={picked.length !== s.words.length} onClick={() => submit(picked.map((i) => s.words[i]!))}>Kiểm tra</button>
              </>
            )}
          </div>
        );
      })()}

      <div aria-live="polite">
        {checked && (
          <div className={ok ? "result right" : "result wrong"}>
            <strong>{ok ? "Đúng rồi" : "Chưa đúng"}</strong>
            {!ok && <p>Đáp án: <b lang="en">{rightAnswer(s)}</b></p>}
            <p>{s.why}</p>
            {!ok && <button onClick={retry}>Làm lại</button>}
          </div>
        )}
      </div>
    </>
  );
}
