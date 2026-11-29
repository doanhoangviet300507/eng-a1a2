# Cổng chuyển giai đoạn — PM-03

Quy tắc: chỉ sang giai đoạn sau khi cổng của giai đoạn trước **đạt bằng số**. Người xác nhận ký vào biên bản họp duyệt cổng. Ngưỡng là mốc khởi đầu, điều chỉnh khi có dữ liệu thật; mọi lần điều chỉnh ghi vào DECISIONS.md.

| GĐ | Cổng | Số đo | Cách đo | Người xác nhận |
|---|---|---|---|---|
| **GĐ0** | Người ngoài đội hiểu bài | **≥5/5 người** (theo D7) ngoài đội dự án xem hết bài lát cắt **và** nói đúng nội dung chính: "I đi với am, he/she/it đi với is, you/we/they đi với are" | Buổi xem thử PM-08: mỗi người tự học trên điện thoại của mình, không được hướng dẫn. Sau đó trả lời 2 câu hỏi miệng: (1) "Bài này dạy gì?" (2) "Nói một câu giới thiệu bản thân". QA-12 quan sát và ghi lại. Sự kiện `lesson_completed` phải có đủ 5 phiên (DATA-11). | PM + QA Lead |
| **GĐ1** | Giữ chân tuần đầu | **10–20 người dùng thử**; D7 retention **≥25%**; tỷ lệ hoàn thành test đầu vào **≥70%** | Phễu PostHog DATA-02. Quy tắc dừng: D7 dưới 25% trong 2 tuần liên tiếp khi đã có ≥20 người thì dừng thêm tính năng mới. | Data Analyst + PM |
| **GĐ2** | Chất lượng nội dung RAG | Duyệt mẫu **30 bài**: **≥27 bài** không có lỗi ngữ pháp và không lệch giáo trình; **0 lỗi nghiêm trọng** (dạy sai quy tắc) | QA-05 chấm theo checklist BA-03; hai người duyệt độc lập, bất đồng thì người thứ ba quyết | QA Lead + BA |
| **GĐ3** | Ý định trả phí và chi phí bền vững | (a) **≥30%** người dùng hoạt động trả lời khảo sát "sẵn lòng trả" cho gói tháng sau năm miễn phí, với **≥50 câu trả lời**; **và** (b) chi phí AI trung bình mỗi người hoạt động mỗi tháng **≤ trần Q7** | (a) Khảo sát trong app (DATA-05 mới); (b) DATA-10 từ bảng ai_calls | Data Analyst + PM + CEO |
| **GĐ4** | Mở rộng | Giữ chân GĐ1–3 ổn định: D7 ≥25% trong **4 tuần liên tiếp** | Dashboard tuần DATA-03 | CEO |

*"Người dùng hoạt động" = có ≥1 phiên học trong 7 ngày gần nhất.*
