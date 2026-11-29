// Bản gọi API thật. Backend chỉ cần làm các route dưới đây (xem docs/API.md).
import { Lesson } from "@/schemas/lesson";
import { Api, ApiError, ApiErrorCode } from "./types";

const codes: ApiErrorCode[] = ["off_topic", "rate_limited", "too_long", "unavailable", "network", "not_found"];

export function createHttpApi(base = "/api"): Api {
  async function call<T>(path: string, method = "GET", body?: unknown): Promise<T> {
    let res: Response;
    try {
      res = await fetch(base + path, { method, headers: body ? { "content-type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
    } catch { throw new ApiError("network"); }
    if (!res.ok) {
      const code = (await res.json().catch(() => null))?.error;
      throw new ApiError(codes.includes(code) ? code : "network");
    }
    return (res.status === 204 ? undefined : await res.json()) as T;
  }
  const lesson = (data: unknown) => {
    const parsed = Lesson.safeParse(data);
    if (!parsed.success) throw new ApiError("unavailable");
    return parsed.data;
  };
  const id = encodeURIComponent;
  return {
    createLesson: async (topic) => lesson(await call("/chat", "POST", { topic })),
    getLesson: async (i) => lesson(await call(`/lessons/${id(i)}`)),
    listLessons: () => call("/lessons"),
    saveProgress: (i, reached) => call(`/lessons/${id(i)}/progress`, "PUT", { reached }),
    addMistake: (lessonId, exercise) => call("/mistakes", "POST", { lessonId, exercise }),
    listMistakes: () => call("/mistakes"),
    resolveMistake: (i) => call(`/mistakes/${id(i)}`, "DELETE"),
    sendFeedback: (lessonId, rating, note) => call("/feedback", "POST", { lessonId, rating, note }),
    getQuota: () => call("/quota"),
    getUser: () => call("/auth/user"),
    signInWithEmail: (email) => call("/auth/email", "POST", { email }),
    signInWithGoogle: () => call("/auth/google", "POST"),
    signOut: () => call("/auth/signout", "POST"),
  };
}
