"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";
import type { Lesson } from "@/schemas/lesson";
import { api, ApiError, ApiErrorCode } from "@/lib/api";
import LessonPlayer from "@/components/LessonPlayer";
import LessonSkeleton from "@/components/LessonSkeleton";
import { errorText } from "@/components/errors";

function View() {
  const id = useSearchParams().get("id") ?? "";
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [error, setError] = useState<ApiErrorCode | null>(null);
  const load = useCallback(() => {
    let current = true;
    setLesson(null); setError(null);
    api.getLesson(id).then((l) => current && setLesson(l))
      .catch((e) => current && setError(e instanceof ApiError ? e.code : "network"));
    return () => { current = false; };
  }, [id]);
  useEffect(load, [load]);
  if (error) return (
    <div className="page"><p className="alert" role="alert">{errorText[error]}</p>
      <p className="actions"><button onClick={load}>Thử lại</button><Link className="button primary" href="/">Chọn bài khác</Link></p></div>
  );
  return lesson ? <LessonPlayer key={lesson.id} lesson={lesson} /> : <LessonSkeleton label="Đang mở bài" />;
}
export default function Page() {
  return <Suspense fallback={<LessonSkeleton label="Đang mở bài" />}><View /></Suspense>;
}
