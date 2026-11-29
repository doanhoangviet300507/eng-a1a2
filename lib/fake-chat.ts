// AI GIẢ: chạy ngay trong trình duyệt, chưa gọi model nào, không cần API key.
// Không đặt API key ở file này: mọi thứ ở đây đều công khai với người xem web.
import sample from "@/samples/lesson_a1_to_be_intro.json";
import { parseLesson, type Lesson } from "@/lib/lesson-schema";

export async function fakeChat(
  message: string,
): Promise<{ text: string; lesson?: Lesson }> {
  const last = message.normalize("NFC").toLowerCase();

  await new Promise((r) => setTimeout(r, 800)); // giả lập thời gian AI soạn bài

  if (/dạy|học|bài|lesson/.test(last)) {
    const result = parseLesson(sample);
    if (!result.ok) throw new Error("Bài mẫu sai schema");
    return {
      text: "(Bản demo) Đây là bài mẫu về am / is / are.",
      lesson: result.lesson,
    };
  }

  return { text: '(Bản demo) Chào bạn! Hãy gõ "dạy tui một bài" để xem slide.' };
}
