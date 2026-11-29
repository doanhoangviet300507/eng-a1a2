import Link from "next/link";

/** Màn hình lỗi thân thiện khi JSON sai schema (FE-02). Chi tiết kỹ thuật chỉ hiện ở môi trường không phải prod. */
export function LessonError({ errors }: { errors: string[] }) {
  const showDetail = process.env.APP_ENV !== "prod";
  return (
    <div className="card error-box" role="alert" data-testid="lesson-error">
      <h2>Bài học này đang được sửa</h2>
      <p>
        Xin lỗi bạn, bài này có lỗi nên tạm thời chưa mở được. Đội ngũ đã được
        báo.
      </p>
      <Link className="btn" href="/">
        ← Về trang chủ
      </Link>
      {showDetail && (
        <details style={{ marginTop: 16 }}>
          <summary className="muted">
            Chi tiết cho đội phát triển ({errors.length} lỗi)
          </summary>
          <ul className="muted">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
