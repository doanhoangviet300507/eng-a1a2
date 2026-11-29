import type { ApiErrorCode } from "@/lib/api";
export const errorText: Record<ApiErrorCode, string> = {
  off_topic: "Mình chỉ dạy tiếng Anh. Bạn thử hỏi một chủ đề học, ví dụ “Gọi món ở nhà hàng”.",
  rate_limited: "Bạn đã dùng hết lượt tạo bài hôm nay. Mai quay lại nhé, hoặc ôn lại bài cũ.",
  too_long: "Câu hỏi dài quá 300 ký tự. Bạn rút gọn lại giúp mình.",
  unavailable: "Chưa tạo được bài cho chủ đề này. Bạn chọn một trong các gợi ý bên dưới.",
  network: "Không kết nối được. Kiểm tra mạng rồi thử lại.",
  not_found: "Không tìm thấy bài học này.",
};
