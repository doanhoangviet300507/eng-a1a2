// localStorage có thể bị chặn hoặc hỏng; khi đó dùng bộ nhớ tạm.
const memory = new Map<string, string>();
export function read<T>(key: string, fallback: T): T {
  try {
    const raw = memory.get(key) ?? globalThis.localStorage?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
export function write(key: string, value: unknown) {
  const raw = JSON.stringify(value);
  try { globalThis.localStorage.setItem(key, raw); memory.delete(key); } catch { memory.set(key, raw); }
}
export function clearAll() {
  memory.clear();
  try { Object.keys(localStorage).filter((k) => k.startsWith("gs.")).forEach((k) => localStorage.removeItem(k)); } catch {}
}
