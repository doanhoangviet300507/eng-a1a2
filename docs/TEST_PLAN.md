# Test plan theo rủi ro và Definition of Done — QA-01

## Definition of Done (mọi PR)
- [ ] Mã task có trong tên nhánh và tên PR (ví dụ `feature/AI-01-schema`)
- [ ] Có test cho logic mới. Nếu sửa lỗi thì có test tái hiện đúng lỗi đó.
- [ ] CI xanh: gitleaks, lint, typecheck, test, validate:samples, build, db-migrations
- [ ] Ít nhất 1 người review đã approve
- [ ] Người làm đã tự dùng thử trên bản preview, trên **điện thoại**
- [ ] Đổi schema DB thì có file migration mới. Đổi schema bài học thì có ghi chú tương thích.
- [ ] Có 1 dòng ghi chú release trong mô tả PR

## Rủi ro và cách kiểm (GĐ0)
| # | Rủi ro | Mức | Kiểm bằng | Trạng thái 30/11 |
|---|---|---|---|---|
| R1 | Bài dạy sai ngữ pháp / giải thích sai | **Chặn** | Checklist duyệt BA-03/QA-02, golden set (AI-06) | Bài mẫu viết tay sẵn; chờ BA-04 duyệt |
| R2 | JSON bài học lệch schema làm trắng trang | Cao | `validate:samples` trong CI, trang lỗi thân thiện, contract test QA-04 | ✅ Tự động: 1 mẫu hợp lệ, 2 mẫu sai bị chặn; trang `?broken=1` |
| R3 | Câu ví dụ dùng từ ngoài trình độ | Cao | Kiểm tra từ cho phép (lib/vocab-check.ts) | ✅ Tự động trong CI |
| R4 | Người dùng thấy bài chưa duyệt | **Chặn** | RLS test số 2 và ràng buộc `approved_needs_reviewer` | ✅ Tự động (supabase/tests) |
| R5 | Lộ dữ liệu người khác | **Chặn** | RLS test số 3–5 | ✅ Tự động |
| R6 | Lộ khóa API | **Chặn** | gitleaks trong CI, không có tiền tố NEXT_PUBLIC_ cho khóa bí mật | ✅ Cấu hình; chờ repo thật để chạy |
| R7 | Âm thanh không khớp chữ hoặc phát chồng | Trung bình | QA-11 thủ công trên iOS Safari và Android Chrome | Chờ AI-09 |
| R8 | Chấm sai câu đúng ("I'm" bị chấm sai) | Trung bình | Unit test lib/grade.test.ts | ✅ 5 test |

## Ma trận thiết bị cho QA-11 (thủ công lát cắt)
iPhone (Safari iOS 17+), Android tầm trung (Chrome), laptop (Chrome, Edge). Màn hình hẹp nhất: 360px.

## Mức độ lỗi (nền cho QA-10)
**Chặn**: sửa trong ngày. **Cao**: sửa trong 2 ngày. **Trung bình**: đưa vào tuần. **Thấp**: backlog.
