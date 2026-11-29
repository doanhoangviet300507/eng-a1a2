"use client";

import { useEffect, useRef } from "react";

/**
 * Bản GĐ0 của FE-03. Khi có storage_path (sau AI-09) phát file từ Storage;
 * khi chưa có, dùng tạm giọng đọc của trình duyệt (nói chậm) để buổi xem thử vẫn có tiếng.
 * Luôn dừng âm thanh đang phát trước khi phát câu mới — không phát chồng.
 */
let current: HTMLAudioElement | null = null;

function stopAll() {
  current?.pause();
  current = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window)
    window.speechSynthesis.cancel();
}

export function AudioButton({
  text,
  src,
}: {
  text: string;
  src?: string | null;
}) {
  const ref = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => stopAll(), []);

  const play = () => {
    stopAll();
    if (src) {
      ref.current ??= new Audio(src);
      current = ref.current;
      current.currentTime = 0;
      void current.play();
      return;
    }
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.8;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <button
      type="button"
      onClick={play}
      aria-label={`Nghe: ${text}`}
      data-testid="audio-play"
    >
      🔊 Nghe
    </button>
  );
}
