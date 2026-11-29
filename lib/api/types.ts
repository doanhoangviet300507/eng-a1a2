// MỌI chỗ frontend cần backend đều đi qua interface này. Làm backend = làm đúng các hàm dưới đây.
import type { Exercise, Lesson } from "@/schemas/lesson";

export type LessonSummary = { id: string; title: string; topic: string; total: number; reached: number; updatedAt: string };
export type Mistake = { id: string; lessonId: string; lessonTitle: string; exercise: Exercise; createdAt: string };
export type Quota = { used: number; limit: number };
export type User = { email: string } | null;
export type ApiErrorCode = "off_topic" | "rate_limited" | "too_long" | "unavailable" | "network" | "not_found";

export class ApiError extends Error {
  constructor(public code: ApiErrorCode) { super(code); }
}

export interface Api {
  createLesson(topic: string): Promise<Lesson>;
  getLesson(id: string): Promise<Lesson>;
  listLessons(): Promise<LessonSummary[]>;
  saveProgress(lessonId: string, reached: number): Promise<void>;
  addMistake(lessonId: string, exercise: Exercise): Promise<void>;
  listMistakes(): Promise<Mistake[]>;
  resolveMistake(id: string): Promise<void>;
  sendFeedback(lessonId: string, rating: "up" | "down", note?: string): Promise<void>;
  getQuota(): Promise<Quota>;
  getUser(): Promise<User>;
  signInWithEmail(email: string): Promise<void>;
  signInWithGoogle(): Promise<void>;
  signOut(): Promise<void>;
}
export const MAX_TOPIC = 300;
