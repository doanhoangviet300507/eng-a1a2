import { useCallback, useEffect, useState } from "react";
export function useLoad<T>(fn: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  // fn phải ổn định (khai báo ngoài component).
  const reload = useCallback(() => { setFailed(false); fn().then(setData).catch(() => setFailed(true)); }, [fn]);
  useEffect(reload, [reload]);
  return { data, failed, reload };
}
