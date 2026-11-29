import { read } from "./storage";
export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;
/** Ưu tiên file giọng AI (audioUrl) khi tốc độ thường; không có thì dùng giọng của trình duyệt. */
export function speak(text: string, slow = false, audioUrl?: string) {
  const fallback = () => {
    if (!canSpeak()) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = read("gs.accent", "en-US");
    u.rate = slow ? 0.75 : 1;
    speechSynthesis.speak(u);
  };
  if (!audioUrl) return fallback();
  const a = new Audio(audioUrl);
  a.playbackRate = slow ? 0.75 : 1;
  a.play().catch(fallback);
}
