"use client";
import Link from "next/link";
import { api } from "@/lib/api";
import { useLoad } from "@/lib/useLoad";
import LoadState from "@/components/LoadState";

const load = () => api.listLessons();
export default function Page() {
  const { data, failed, reload } = useLoad(load);
  return (
    <div className="page">
      <h1>Bài đã học</h1>
      {!data ? <LoadState failed={failed} retry={reload} /> : data.length === 0 ? (
        <div className="empty"><p>Bạn chưa học bài nào.</p><Link className="button primary" href="/">Học bài đầu tiên</Link></div>
      ) : (
        <ul className="list">
          {data.map((l) => (
            <li key={l.id}><Link href={`/lesson?id=${l.id}`}>
              <strong>{l.title}</strong>
              <span>{l.reached >= l.total ? "Đã xong" : `Đang ở thẻ ${l.reached}/${l.total}`}, {new Date(l.updatedAt).toLocaleDateString("vi-VN")}</span>
              <meter min={0} max={l.total} value={l.reached} aria-label="Tiến độ" />
            </Link></li>
          ))}
        </ul>
      )}
    </div>
  );
}
