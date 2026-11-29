"use client";
import { useEffect, useState } from "react";
import { api, isDemo, User } from "@/lib/api";

export default function Page() {
  const [user, setUser] = useState<User>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  useEffect(() => { api.getUser().then(setUser).catch(() => {}); }, []);
  const run = async (fn: () => Promise<void>) => {
    setState("busy");
    try { await fn(); const u = await api.getUser(); setUser(u); setState(u ? "idle" : "sent"); }
    catch { setState("error"); }
  };
  return (
    <div className="page narrow">
      <h1>{user ? "Tài khoản" : "Đăng nhập"}</h1>
      {user ? (<><p>Đang đăng nhập: <b>{user.email}</b></p><button onClick={() => run(api.signOut.bind(api)).then(() => setState("idle"))}>Đăng xuất</button></>) : (
        <>
          <p className="lead">Đăng nhập để giữ bài học khi đổi máy.</p>
          {isDemo && <p className="note">Bản dùng thử: đăng nhập chỉ mô phỏng, không gửi email.</p>}
          <button disabled={state === "busy"} onClick={() => run(() => api.signInWithGoogle())}>Tiếp tục với Google</button>
          <form onSubmit={(e) => { e.preventDefault(); run(() => api.signInWithEmail(email)); }}>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="primary" disabled={state === "busy"}>Gửi link đăng nhập</button>
          </form>
          {state === "sent" && <p role="status">Đã gửi link tới {email}. Mở email để đăng nhập.</p>}
        </>
      )}
      {state === "error" && <p className="alert" role="alert">Chưa đăng nhập được. Bạn thử lại.</p>}
    </div>
  );
}
