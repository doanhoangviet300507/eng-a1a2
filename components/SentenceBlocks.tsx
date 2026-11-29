import type { Sentence } from "@/schemas/lesson";
import { speak } from "@/lib/tts";
import { Sound, Turtle } from "./icons";

export const roles = { who: "Ai", verb: "Làm gì / là", rest: "Phần còn lại" } as const;

export default function SentenceBlocks({ s }: { s: Sentence }) {
  const full = s.chunks.map((c) => c.en).join(" ");
  return (
    <div className="sentence">
      <div className="blocks" lang="en">
        {s.chunks.map((c, i) => (
          <span key={i} className={`block ${c.role}`} title={roles[c.role]}>
            <b>{c.en}</b><small lang="vi">{c.vi}</small>
          </span>
        ))}
      </div>
      <div className="sentence-foot">
        <p>{s.vi}</p>
        <button className="icon-btn" onClick={() => speak(full, false, s.audioUrl)} aria-label={`Nghe: ${full}`} title="Nghe"><Sound /></button>
        <button className="icon-btn" onClick={() => speak(full, true, s.audioUrl)} aria-label={`Nghe chậm: ${full}`} title="Nghe chậm"><Turtle /></button>
      </div>
    </div>
  );
}
