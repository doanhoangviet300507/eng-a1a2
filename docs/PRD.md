# PRD — Web app AI học tiếng Anh cho người mất gốc (A1→A2)

**Mã task:** PM-01 · **Phiên bản:** 0.1 (30/11/2026) · **Trạng thái:** Chờ 7 trưởng phòng ký duyệt (hạn 17:00 01/12)

## 1. Đối tượng
Người đi làm **22–40 tuổi** ở Việt Nam, mất gốc tiếng Anh (dưới A1 hoặc A1 chưa vững), cần tiếng Anh cơ bản cho công việc: giới thiệu bản thân, nói về công việc, đọc email ngắn, giao tiếp đơn giản với khách và đồng nghiệp. Mỗi ngày có 10–15 phút, học chủ yếu trên điện thoại.

*Không phải đối tượng MVP:* người dưới 18 tuổi (tránh thêm yêu cầu pháp lý về đồng ý của phụ huynh), người đã ở B1 trở lên, người luyện thi chứng chỉ.

## 2. Bài toán
- Học viên mất gốc bỏ cuộc vì bài học quá dài, giải thích bằng tiếng Anh, không biết mình yếu chỗ nào.
- Chatbot AI tổng quát trả lời được nhưng không dẫn dắt; người mất gốc không biết hỏi gì.
- Học viên ngại nói, không có người sửa lỗi theo kiểu người Việt hay mắc.

## 3. Khác biệt
1. **Giáo trình riêng tự biên soạn** (công ty sở hữu): 37 điểm ngữ pháp, 500–1.000 từ theo ngữ cảnh người đi làm.
2. **Giải thích bằng tiếng Việt, đối chiếu với tiếng Việt** và nêu đúng lỗi người Việt hay mắc.
3. **Dẫn dắt trước, chat sau:** màn hình chính là "Bài hôm nay" 8–10 phút, không phải ô chat.
4. **Bài AI sinh luôn qua kiểm tra tự động và duyệt tay** trước khi tới người học.

## 4. Phạm vi MVP (GĐ0–GĐ3)
| Giai đoạn | Tính năng |
|---|---|
| GĐ0 | Một bài lát cắt dọc "to be (am/is/are) — giới thiệu bản thân": slide, âm thanh, 3 dạng bài tập (trắc nghiệm, điền chỗ trống, dịch Việt→Anh). Không đăng nhập; kết quả lưu ẩn danh. |
| GĐ1 | Đăng nhập, test đầu vào 15–20 câu, bản đồ lỗ hổng, phiên luyện 10 phút, ôn tập lặp lại (ts-fsrs), nút phản hồi. |
| GĐ2 | RAG trên giáo trình riêng, "sổ lỗi của tôi", ô hỏi thêm trong bài. |
| GĐ3 | Luyện nhại giọng (so khớp văn bản), hạn mức dùng AI mỗi ngày, khảo sát ý định trả phí. **Không thu phí.** |

## 5. Mô hình kinh doanh (quyết định 29/11/2026)
- **Miễn phí 1 năm tính từ ngày ra mắt công khai.** Ai đăng ký trong năm đầu đều dùng miễn phí tới cùng một ngày kết thúc.
- Trong năm miễn phí: thu thập dữ liệu sử dụng, giữ chân, chi phí AI trên mỗi người và ý định trả phí. Hết năm mới làm bài toán định giá gói tháng (subscription).
- Chi phí vẫn phải kiểm soát trong năm miễn phí: **hạn mức dùng AI mỗi ngày (BE-12) và cảnh báo chi phí (OPS-07) vẫn bắt buộc.**
- Phải thông báo rõ ngày kết thúc miễn phí ngay khi người dùng đăng ký, để tránh cảm giác bị "lừa" khi bắt đầu thu phí.

## 6. Non-goals (không làm trong MVP)
- Chấm điểm phát âm (mimic chỉ so khớp văn bản).
- Bảng xếp hạng, mạng xã hội, kết bạn.
- Nhiều ngôn ngữ giao diện (chỉ tiếng Việt), nhiều ngôn ngữ học (chỉ tiếng Anh).
- Trình độ B1 trở lên; luyện thi IELTS/TOEIC.
- Ứng dụng di động native (chỉ web, ưu tiên điện thoại).
- Thanh toán trong năm miễn phí (BE-06, FE-13 hoãn; xem docs/DECISIONS.md).
- Chat AI tự do không gắn bài học.

## 7. Chỉ số thành công
Xem docs/GATES.md. Chỉ số bắc cực: **số người hoàn thành ≥3 phiên học trong tuần**.

## 8. Rủi ro chính
| Rủi ro | Giảm thiểu |
|---|---|
| Bài AI sai ngữ pháp | Kiểm tra schema và từ vựng tự động, golden set, duyệt tay 100% ở GĐ0–2 |
| Chi phí AI trong năm miễn phí vượt kiểm soát | Cache bài theo (chủ đề + trình độ), hạn mức mỗi ngày, cảnh báo ngân sách |
| Người dùng không quay lại | Đo D1/D7 từ GĐ1; quy tắc dừng thêm tính năng khi D7 dưới ngưỡng |
| Dữ liệu cá nhân | Không đăng nhập ở GĐ0; RLS từ chối mặc định; luật sư xem chính sách trước khi ra mắt công khai |

## Ký duyệt
| Phòng | Trưởng phòng | Ngày |
|---|---|---|
| Product/BA | | |
| Frontend | | |
| Backend | | |
| AI/ML | | |
| DevOps/Bảo mật | | |
| QA | | |
| Data | | |
