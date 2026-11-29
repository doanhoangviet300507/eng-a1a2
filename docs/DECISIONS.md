# Checklist quyết định — PM-02

Mỗi mục ghi người chốt, ngày chốt và hệ quả tới task.

| # | Quyết định cần chốt | Kết luận | Người chốt | Ngày | Hệ quả |
|---|---|---|---|---|---|
| Q1 | Nhóm đối tượng chính | Người đi làm 22–40 tuổi, mất gốc | CEO | 29/11/2026 | Ngữ cảnh bài học: công việc, đồng nghiệp, quê quán. Không phục vụ người dưới 18 trong MVP. |
| Q2 | Bản quyền giáo trình | Tự biên soạn, công ty sở hữu toàn bộ | CEO | 29/11/2026 | BA-01 soạn danh mục dựa trên khung CEFR công khai (chỉ tham khảo cấp độ, không chép nội dung). Cột `source` = "Tự biên soạn — công ty sở hữu". Đã đạt trước hạn 04/12 của D8, với điều kiện đợt 2 giữ đúng nguyên tắc này. |
| Q3 | Mô hình thu phí | Miễn phí 1 năm tính từ ngày ra mắt công khai; sau đó dựa trên dữ liệu 1 năm để định giá gói tháng | CEO | 29/11/2026 | Xem bảng điều chỉnh task bên dưới. |
| Q4 | Người dùng thử đầu tiên | 5–10 người quen của nhân viên, phải là người ngoài đội dự án | CEO | 29/11/2026 | PM-08: mỗi phòng giới thiệu 1–2 người; lập danh sách trước 05/12. |
| Q5 | Cổng GĐ3 | Thay "có người trả tiền đầu tiên" bằng: ý định trả phí + chi phí AI dưới trần | CEO | 29/11/2026 | Xem docs/GATES.md. |
| Q6 | Ngày ra mắt công khai (mốc bắt đầu năm miễn phí) | **Chưa chốt.** Đề xuất: sau khi qua cổng GĐ2 | — | Hạn: họp duyệt cổng GĐ1 | Ngày kết thúc miễn phí = ngày ra mắt + 12 tháng. |
| Q7 | Trần chi phí AI mỗi bài và mỗi người mỗi tháng | **Chưa chốt.** Đặt sau AI-05 (09/12), theo D10 | PM | 09/12/2026 | Dùng cho cổng GĐ3 và hạn mức BE-12. |

## Điều chỉnh task do Q3 (miễn phí 1 năm)
| Task | Trước | Sau |
|---|---|---|
| PM-06 | Chốt gói giá trước khi thu phí (GĐ3) | Tách thành hai phần. **PM-06a (GĐ3):** điều khoản dùng và chính sách riêng tư cho năm miễn phí, câu thông báo ngày kết thúc. **PM-06b (sau năm miễn phí):** định giá gói tháng. |
| BE-06, FE-13 | Tích hợp thanh toán ở GĐ3 | Hoãn tới trước ngày kết thúc miễn phí 2 tháng |
| DATA-05 | Phân tích chuyển đổi trả phí | Đổi thành khảo sát ý định trả phí và mức giá chấp nhận (Van Westendorp), làm ở GĐ3 |
| DATA-10, BE-12, OPS-07 | Như cũ | **Quan trọng hơn:** năm miễn phí không có doanh thu bù chi phí |
| SEC-05 | Luật sư xem trước khi thu phí | Luật sư xem trước ngày **ra mắt công khai** |
