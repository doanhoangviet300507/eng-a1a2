# Tracking plan — DATA-01 (bản GĐ0)

**Quy tắc:** tên sự kiện `snake_case`, dạng `đối_tượng_hành_động` ở thì quá khứ. Không gắn sự kiện nào nằm ngoài tài liệu này. Muốn thêm sự kiện thì mở PR sửa file này và Data Analyst review.

**Quyền riêng tư (DATA-08 tối thiểu, đưa sớm theo nhật ký CEO):**
- Định danh duy nhất là `anon_session_id`, một UUID ngẫu nhiên do server cấp. GĐ1 thêm `user_id` dạng UUID, không bao giờ dùng email.
- **Không gửi** email, tên, số điện thoại hay nội dung câu trả lời tự do (bài dịch, ô hỏi thêm) vào PostHog. Chỉ gửi `is_correct`.
- Bật `mask_all_text` và `mask_all_element_attributes` nếu dùng session replay. GĐ0 tắt hẳn session replay.
- Tắt autocapture. Chỉ dùng sự kiện khai báo ở đây.

## Thuộc tính chung (mọi sự kiện)
| Thuộc tính | Kiểu | Ví dụ |
|---|---|---|
| `anon_session_id` | uuid | `3f2c…` |
| `app_env` | `local`\|`dev`\|`prod` | `prod` |
| `app_version` | string (git sha ngắn) | `a1b2c3d` |
| `device_type` | `mobile`\|`tablet`\|`desktop` | `mobile` |

## Sự kiện GĐ0
| Sự kiện | Khi nào bắn | Thuộc tính riêng |
|---|---|---|
| `lesson_started` | Mở slide đầu tiên của bài | `lesson_key`, `lesson_id`, `slide_count` |
| `slide_viewed` | Mỗi lần một slide hiện ra | `lesson_key`, `slide_id`, `slide_type`, `slide_index` |
| `audio_played` | Bấm nút nghe | `lesson_key`, `slide_id`, `source` (`storage`\|`browser_tts`) |
| `exercise_submitted` | Bấm "Kiểm tra" | `lesson_key`, `slide_id`, `exercise_kind`, `is_correct`, `time_on_slide_ms` |
| `lesson_completed` | Tới slide cuối và bấm "Xong" | `lesson_key`, `score` (0–3), `duration_ms` |
| `lesson_abandoned` | Rời trang hoặc ẩn tab hơn 5 phút khi chưa xong | `lesson_key`, `last_slide_index` |
| `lesson_reported` | Bấm "báo lỗi bài này" (FE-10, có thể có từ GĐ0) | `lesson_key`, `slide_id`, `has_reason` (bool) |

## Sự kiện GĐ1 (khai báo trước để FE đặt chỗ)
`test_started`, `test_completed` (`score`, `duration_ms`), `gap_map_viewed`, `session_started`, `session_completed` (`difficulty_rating`: `de`\|`vua`\|`kho`), `review_done` (`items`, `correct`), `signed_up`, `signed_in`.

## Chỉ số GĐ0 lấy từ các sự kiện này (DATA-11)
- **Hoàn thành bài** = số `lesson_completed` / số `lesson_started`, tính theo phiên.
- **Điểm trung bình** = trung bình `score`.
- **Slide bị bỏ nhiều nhất** = phân bố `last_slide_index` của `lesson_abandoned`.
