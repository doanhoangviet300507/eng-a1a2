"use client";
import { useState } from "react";
import type { Slide } from "@/schemas/lesson";
import SentenceBlocks, { roles } from "../SentenceBlocks";

type Of<T extends Slide["type"]> = Extract<Slide, { type: T }>;

// Ảnh tải sau chữ; lỗi thì ẩn đi.
function Picture({ src }: { src?: string }) {
  const [state, set] = useState<"load" | "ok" | "error">("load");
  if (!src || state === "error") return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`picture ${state}`} src={src} alt="" loading="lazy" onLoad={() => set("ok")} onError={() => set("error")} />;
}
export const Intro = ({ s }: { s: Of<"intro"> }) => (
  <><h2>{s.title}</h2><ul className="points">{s.goals.map((g) => <li key={g}>{g}</li>)}</ul></>
);
export const Explain = ({ s }: { s: Of<"explain"> }) => (
  <><h2>{s.title}</h2><p className="body">{s.body}</p>{s.tip && <p className="tip">{s.tip}</p>}<Picture src={s.imageUrl} /></>
);
export const Examples = ({ s }: { s: Of<"examples"> }) => (
  <>
    <h2>{s.title}</h2>
    <ul className="legend">{(["who", "verb", "rest"] as const).map((r) => <li key={r} className={r}>{roles[r]}</li>)}</ul>
    {s.sentences.map((x, i) => <SentenceBlocks key={i} s={x} />)}
    <Picture src={s.imageUrl} />
  </>
);
export const Summary = ({ s }: { s: Of<"summary"> }) => (
  <><h2>{s.title}</h2><ul className="points">{s.points.map((p) => <li key={p}>{p}</li>)}</ul></>
);
