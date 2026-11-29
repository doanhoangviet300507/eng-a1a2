"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError, ApiErrorCode, MAX_TOPIC, Quota } from "@/lib/api";
import { errorText } from "./errors";
import { Up } from "./icons";
import LessonSkeleton from "./LessonSkeleton";

const quick = ["Giới thiệu bản thân", "Giao tiếp đi cà phê", "Phân biệt in/on/at"];

export default function Composer() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<ApiErrorCode | null>(null);
  const [quota, setQuota] = useState<Quota | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    api.getQuota().then(setQuota).catch(() => {});
    return () => { alive.current = false; };
  }, []);

  async function create(t: string) {
    if (!t.trim() || busy) return;
    setBusy(t); setError(null);
    try {
      const lesson = await api.createLesson(t);
      if (alive.current) router.push(`/lesson?id=${encodeURIComponent(lesson.id)}`);
    } catch (e) {
      if (alive.current) { setError(e instanceof ApiError ? e.code : "network"); setBusy(null); }
    }
  }

  if (busy) return <LessonSkeleton label={`Đang soạn bài “${busy}”`} />;
  return (
    <>
      <form className="composer" onSubmit={(e) => { e.preventDefault(); create(topic); }}>
        <label htmlFor="topic" className="sr-only">Bạn muốn học gì?</label>
        <textarea id="topic" rows={3} maxLength={MAX_TOPIC} value={topic} placeholder="Bạn muốn học gì?"
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); create(topic); } }} />
        <div className="composer-foot">
          <span>{quota ? `Còn ${Math.max(0, quota.limit - quota.used)} lượt tạo bài hôm nay` : ""}</span>
          <span className="count">{topic.length}/{MAX_TOPIC}</span>
          <button className="send" disabled={!topic.trim()} aria-label="Tạo bài học"><Up /></button>
        </div>
      </form>
      {error && <p className="alert" role="alert">{errorText[error]}</p>}
      <div className="chips">
        {quick.map((q) => <button key={q} onClick={() => create(q)}>{q}</button>)}
      </div>
    </>
  );
}
