"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="page"><h1>Trang bị lỗi</h1><button className="primary" onClick={reset}>Tải lại</button></div>;
}
