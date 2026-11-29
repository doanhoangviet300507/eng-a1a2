import { Suspense } from "react";
import { Preview } from "./Preview";

/**
 * FE-02: trang xem thử. ?broken=1 để kiểm tra màn hình lỗi thân thiện (không trắng trang).
 * GĐ0 dùng JSON mẫu; FE-15 sẽ đổi sang gọi API thật /api/lessons.
 */
export default function LessonPreviewPage() {
  return (
    <main>
      <Suspense fallback={<p>Đang tải bài học…</p>}>
        <Preview />
      </Suspense>
    </main>
  );
}
