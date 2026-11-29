# Danh mục giáo trình — BA-01 đợt 1 (30/11/2026)

| File | Số mục | Ghi chú |
|---|---|---|
| topics.csv | 15 chủ đề (T00–T14) | T00 là từ chức năng (đại từ, mạo từ, giới từ) |
| grammar_points.csv | 37 điểm ngữ pháp (G001–G025 là A1, G026–G037 là A2) | Có cột `prerequisite` để làm lộ trình GĐ1 |
| vocab_items.csv | 256 từ/cụm từ A1 thuộc T00–T05 | Sinh từ scripts/build-vocab.py. **Đợt 2** (trước 04/12) bổ sung T06–T14 và từ A2 để đạt 500–1.000 từ. |

## Bản quyền (quyết định Q2)
- Toàn bộ nội dung **tự biên soạn, công ty sở hữu**. Cột `source` của mọi dòng ghi "Tự biên soạn — công ty sở hữu".
- Khung CEFR (Hội đồng châu Âu) chỉ dùng để **tham khảo cách chia cấp độ**. Không sao chép danh sách từ, câu ví dụ hay bài tập từ giáo trình thương mại nào.
- Danh sách từ thông dụng là kiến thức chung, không thuộc bản quyền riêng của ai. Phần nghĩa tiếng Việt và câu ví dụ do BA viết.
- Nếu sau này nhập thêm nguồn ngoài: thêm giá trị `source` mới, kèm giấy phép trong file này, và PM duyệt trước khi nạp.

## Kiểm tra đã chạy
- Không trùng (word, pos); id đúng định dạng; mọi `topic_id` và `prerequisite` đều tồn tại (seed nạp vào Postgres không lỗi khóa ngoại).
- Mọi từ tiếng Anh trong bài mẫu lát cắt đều có trong danh sách (`npm run validate:samples`).
- **Chưa làm:** kiểm tra ngẫu nhiên 20 dòng bởi người thứ hai (tiêu chí của BA-02). Lên lịch ngày 01/12.
