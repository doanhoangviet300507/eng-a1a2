"use client";
import Link from "next/link";
import { useState } from "react";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/useLoad";
import LoadState from "@/components/LoadState";
import ExerciseSlide from "@/components/slides/ExerciseSlide";

const load = () => api.listMistakes();
export default function Page() {
  const { data, failed, reload } = useLoad(load);
  const [solved, setSolved] = useState(false);
  const m = data?.[0];
  return (
    <div className="page">
      <h1>Ôn câu sai</h1>
      {!data ? <LoadState failed={failed} retry={reload} /> : !m ? (
        <div className="empty"><p>Không còn câu nào cần ôn. Câu bạn làm sai trong bài học sẽ hiện ở đây.</p><Link className="button primary" href="/">Học bài mới</Link></div>
      ) : (
        <>
          <p className="lead">Còn {data.length} câu. Câu này từ bài “{m.lessonTitle}”.</p>
          <div className="card" key={m.id}><ExerciseSlide s={m.exercise} onAnswer={(_, ok) => setSolved(ok)} /></div>
          {solved && <button className="primary" onClick={() => api.resolveMistake(m.id).then(() => { setSolved(false); reload(); })}>Xong câu này</button>}
        </>
      )}
    </div>
  );
}
