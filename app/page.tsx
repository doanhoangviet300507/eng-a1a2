import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Học tiếng Anh từ con số 0</h1>
      <p className="vi">
        Bản lát cắt dọc GĐ0: một bài học hoàn chỉnh về{" "}
        <strong>am / is / are</strong>.
      </p>
      <div className="card">
        <h2>Bài hôm nay</h2>
        <p>Giới thiệu bản thân với am / is / are — khoảng 8 phút.</p>
        <Link className="btn" href="/lesson/preview" data-testid="start-lesson">
          Bắt đầu học →
        </Link>
      </div>
    </main>
  );
}
