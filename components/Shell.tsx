"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { api, isDemo, LessonSummary, User } from "@/lib/api";
import { read } from "@/lib/storage";
import { applyPrefs } from "@/lib/prefs";
import { Book, Gear, Menu, Plus, Redo } from "./icons";

const nav = [
  { href: "/", label: "Bài mới", icon: <Plus /> },
  { href: "/lessons", label: "Bài đã học", icon: <Book /> },
  { href: "/review", label: "Ôn câu sai", icon: <Redo /> },
  { href: "/settings", label: "Cài đặt", icon: <Gear /> },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/(.)\/$/, "$1"); // bỏ dấu / cuối (trailingSlash)
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<LessonSummary[]>([]);
  const [user, setUser] = useState<User>(null);
  useEffect(() => { applyPrefs(read("gs.prefs", {})); }, []);
  useEffect(() => {
    setOpen(false);
    api.listLessons().then((l) => setRecent(l.slice(0, 6))).catch(() => {});
    api.getUser().then(setUser).catch(() => {});
  }, [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);

  return (
    <div className="shell">
      <header className="topbar">
        <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Mở menu" aria-expanded={open}><Menu /></button>
        <Link href="/" className="brand">Mở lời</Link>
      </header>
      {open && <button className="scrim" aria-label="Đóng menu" onClick={() => setOpen(false)} />}
      <aside className={open ? "side open" : "side"}>
        <Link href="/" className="brand">Mở lời</Link>
        <nav aria-label="Menu chính">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined} onClick={() => setOpen(false)}>{n.icon}{n.label}</Link>
          ))}
        </nav>
        {recent.length > 0 && (
          <div className="recent">
            <p>Gần đây</p>
            {recent.map((l) => <Link key={l.id} href={`/lesson?id=${l.id}`} onClick={() => setOpen(false)}>{l.topic}</Link>)}
          </div>
        )}
        <div className="side-foot">
          {isDemo && <p className="note">Bản dùng thử: dữ liệu chỉ lưu trên máy này.</p>}
          <Link href="/login" className="account">{user ? user.email : "Đăng nhập"}</Link>
        </div>
      </aside>
      <main>{children}</main>
    </div>
  );
}
