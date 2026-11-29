# Hợp đồng API cho backend

Frontend xong. Backend chỉ cần làm các route dưới đây trong `app/api/`, rồi đặt `NEXT_PUBLIC_API=http`.
Kiểu dữ liệu: `schemas/lesson.ts` và `lib/api/types.ts`. Lỗi trả `{ "error": "<mã>" }` kèm HTTP status 4xx/5xx.
Mã lỗi: off_topic, rate_limited, too_long, unavailable, network, not_found. Route không có dữ liệu trả 204.

| Thứ tự | Route | Body | Trả về |
|---|---|---|---|
| 1 | POST /api/chat | {topic} | Lesson |
| 1 | GET /api/lessons/:id | | Lesson |
| 2 | GET /api/quota | | Quota |
| 2 | POST /api/feedback | {lessonId, rating, note?} | 204 |
| 3 | GET /api/lessons | | LessonSummary[] |
| 3 | PUT /api/lessons/:id/progress | {reached} | 204 |
| 3 | GET /api/mistakes | | Mistake[] |
| 3 | POST /api/mistakes | {lessonId, exercise} | 204 |
| 3 | DELETE /api/mistakes/:id | | 204 |
| 4 | GET /api/auth/user | | User |
| 4 | POST /api/auth/email, /google, /signout | {email} cho email | 204 |

## Lưu ý
- Server tự kiểm tra lại mọi đầu vào (độ dài, quyền sở hữu); giới hạn ở giao diện không phải bảo mật.
- Đăng nhập Google qua Supabase cần chuyển hướng trình duyệt: sửa riêng `signInWithGoogle` trong `lib/api/http.ts`.
- Lịch sử, tiến độ, câu sai cần ID người dùng (ẩn danh hoặc đăng nhập).

## Mẹo tiết kiệm token khi nhờ AI làm backend
Mỗi phiên chỉ đưa `docs/API.md`, `schemas/lesson.ts`, `lib/api/types.ts` và làm một nhóm route theo cột "Thứ tự".
