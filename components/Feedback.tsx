"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function Feedback({ lessonId }: { lessonId: string }) {
  const [step, setStep] = useState<"ask" | "why" | "done">("ask");
  const [note, setNote] = useState("");
  const [failed, setFailed] = useState(false);
  const send = (r: "up" | "down", n?: string) =>
    api.sendFeedback(lessonId, r, n).then(() => setStep("done")).catch(() => setFailed(true));
  return (
    <div className="feedback">
      {step === "ask" && (<><span>Bài này dễ hiểu không?</span>
        <button onClick={() => send("up")}>👍 Dễ hiểu</button>
        <button onClick={() => setStep("why")}>👎 Khó hiểu</button></>)}
      {step === "why" && (
        <form onSubmit={(e) => { e.preventDefault(); send("down", note); }}>
          <label htmlFor="note">Chỗ nào làm bạn khó hiểu?</label>
          <textarea id="note" rows={2} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} />
          <button className="primary">Gửi góp ý</button>
        </form>)}
      {step === "done" && <span role="status">Đã gửi góp ý. Cảm ơn bạn.</span>}
      {failed && step !== "done" && <p className="alert" role="alert">Chưa gửi được. Bạn thử lại.</p>}
    </div>
  );
}
