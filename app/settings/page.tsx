"use client";
import { useEffect, useState } from "react";
import { isDemo } from "@/lib/api";
import { applyPrefs, Prefs } from "@/lib/prefs";
import { clearAll, read, write } from "@/lib/storage";
import { speak } from "@/lib/tts";

function Choice({ legend, value, options, onChange }: { legend: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <fieldset><legend>{legend}</legend><div className="segment">
      {options.map(([v, label]) => (
        <label key={v}><input type="radio" name={legend} checked={value === v} onChange={() => onChange(v)} /><span>{label}</span></label>
      ))}
    </div></fieldset>
  );
}
export default function Page() {
  const [prefs, setPrefs] = useState<Prefs>({});
  const [accent, setAccent] = useState("en-US");
  const [confirm, setConfirm] = useState(false);
  useEffect(() => { setPrefs(read("gs.prefs", {})); setAccent(read("gs.accent", "en-US")); }, []);
  const update = (p: Prefs) => { const next = { ...prefs, ...p }; setPrefs(next); write("gs.prefs", next); applyPrefs(next); };
  return (
    <div className="page">
      <h1>Cài đặt</h1>
      <Choice legend="Giao diện" value={prefs.theme ?? "auto"} options={[["auto", "Theo máy"], ["light", "Sáng"], ["dark", "Tối"]]} onChange={(v) => update({ theme: v as Prefs["theme"] })} />
      <Choice legend="Cỡ chữ" value={prefs.size ?? "normal"} options={[["normal", "Vừa"], ["large", "Lớn"]]} onChange={(v) => update({ size: v as Prefs["size"] })} />
      <Choice legend="Giọng đọc" value={accent} options={[["en-US", "Anh Mỹ"], ["en-GB", "Anh Anh"]]} onChange={(v) => { setAccent(v); write("gs.accent", v); speak("Hello, nice to meet you."); }} />
      {isDemo && (
        <fieldset><legend>Dữ liệu trên máy này</legend>
          {confirm ? (<><p>Xóa lịch sử, câu sai và cài đặt? Không khôi phục được.</p>
            <p className="actions"><button className="danger" onClick={() => { clearAll(); location.assign("/"); }}>Xóa dữ liệu</button><button onClick={() => setConfirm(false)}>Giữ lại</button></p></>)
            : <button onClick={() => setConfirm(true)}>Xóa dữ liệu</button>}
        </fieldset>
      )}
    </div>
  );
}
