"use client";
import { useState } from "react";
import type { Lesson } from "@/lib/lesson-schema";
import { LessonPlayer } from "@/components/slides/LessonPlayer";
import { fakeChat } from "@/lib/fake-chat";

type Msg = { role: "user" | "assistant"; content: string };

export default function Chat() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  async function send() {
    if (!input.trim() || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: input }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const data = await fakeChat(next.at(-1)!.content);
      setMessages([...next, { role: "assistant", content: data.text }]);
      if (data.lesson) setLesson(data.lesson);
    } catch {
      setMessages(messages);
      setInput(input);
      alert("Lỗi kết nối, thử lại nhé.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      {messages.map((m, i) => (
        <p key={i} style={{ whiteSpace: "pre-wrap" }}>
          <strong>{m.role === "user" ? "Bạn" : "Gia sư"}:</strong> {m.content}
        </p>
      ))}
      {lesson && <LessonPlayer key={JSON.stringify(lesson)} lesson={lesson} />}
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && send()}
        placeholder="Bạn muốn học gì?" />
      <button type="button" className="primary" onClick={send} disabled={busy}>
        {busy ? "Đang soạn…" : "Gửi"}
      </button>
    </main>
  );
}
