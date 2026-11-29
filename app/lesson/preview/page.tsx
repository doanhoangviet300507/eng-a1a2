import { parseLesson } from "@/lib/lesson-schema";
import sample from "@/samples/lesson_a1_to_be_intro.json";
import broken from "@/samples/invalid/missing_exercise.json";
import { LessonPlayer } from "@/components/slides/LessonPlayer";
import { LessonError } from "@/components/slides/LessonError";

/**
 * FE-02: trang xem thử. ?broken=1 để kiểm tra màn hình lỗi thân thiện (không trắng trang).
 * GĐ0 dùng JSON mẫu; FE-15 sẽ đổi sang gọi API thật /api/lessons.
 */
export default async function LessonPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ broken?: string }>;
}) {
  const { broken: wantBroken } = await searchParams;
  const result = parseLesson(wantBroken ? broken : sample);

  return (
    <main>
      {result.ok ? (
        <LessonPlayer lesson={result.lesson} />
      ) : (
        <LessonError errors={result.errors} />
      )}
    </main>
  );
}
