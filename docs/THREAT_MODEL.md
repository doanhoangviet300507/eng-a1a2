# Threat model (STRIDE, bản nhẹ) — SEC-01

Phạm vi GĐ0: trình duyệt → Next.js (Vercel) → Supabase (Postgres, Storage); server → Claude API; server → TTS. Không có đăng nhập.

| # | Luồng | STRIDE | Mối đe dọa | Biện pháp | Chủ | Trạng thái |
|---|---|---|---|---|---|---|
| T1 | Gọi AI | Information disclosure | Lộ `ANTHROPIC_API_KEY` ra trình duyệt | Chỉ gọi AI ở server; khóa không có tiền tố `NEXT_PUBLIC_`; SEC-02 kiểm bundle | AI Lead | Thiết kế xong |
| T2 | Repo | Information disclosure | Commit nhầm `.env` | `.gitignore`, gitleaks trong CI, khóa dev/prod tách riêng (BE-02) | DevOps | Cấu hình xong |
| T3 | Đọc bài | Information disclosure | Người dùng xem bài chưa duyệt | RLS `status='approved'`, ràng buộc DB bắt buộc có người duyệt | Backend Lead | ✅ Có test |
| T4 | Ghi kết quả ẩn danh | Tampering / DoS | Spam ghi kết quả, làm bẩn số liệu cổng GĐ0 | Ghi qua API server; giới hạn tốc độ theo `anon_session_id` và IP; trình duyệt không ghi thẳng DB | Backend | Thiết kế; làm ở BE-14 |
| T5 | Ghi kết quả ẩn danh | Spoofing | Giả `anon_session_id` của người khác | ID do server cấp (UUID ngẫu nhiên), cookie `HttpOnly; Secure; SameSite=Lax` | Backend | Thiết kế |
| T6 | Sinh bài | Tampering (prompt injection) | GĐ0 chưa có đầu vào người dùng tới AI. GĐ2 có ô hỏi thêm. | GĐ0: không áp dụng. GĐ2: SEC-04 | Security | Chưa tới hạn |
| T7 | Chi phí AI | Denial of wallet | Gọi sinh bài lặp làm tăng chi phí | Cache theo (chủ đề + trình độ + điểm ngữ pháp) có unique index; chỉ job nội bộ được sinh bài; cảnh báo ngân sách OPS-07 | AI + DevOps | Index ✅ |
| T8 | Mọi bảng | Elevation of privilege | Bảng mới quên bật RLS | Quy ước: migration tạo bảng phải có `enable row level security`. Bổ sung check CI ở BE-04. | Backend Lead | Ghi nhận |
| T9 | PostHog | Information disclosure | Gửi dữ liệu cá nhân vào analytics | Tracking plan cấm; tắt autocapture và session replay | Data | ✅ Trong tài liệu |

## ADR
- **ADR-001 (30/11):** GĐ0 không đăng nhập, kết quả lưu theo phiên ẩn danh (D4). Hệ quả: chưa có dữ liệu cá nhân, giảm phạm vi pháp lý ở GĐ0.
- **ADR-002 (30/11):** RLS từ chối mặc định (D6). Ghi dữ liệu từ trình duyệt đi qua API server dùng service role.
- **ADR-003 (30/11):** Chấm bài tập ở GĐ0 bằng luật, không dùng LLM (lib/grade.ts). Lý do: rẻ, ổn định, kiểm thử được. Chấm bằng AI để tới AI-08.
