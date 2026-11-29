import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Học tiếng Anh từ con số 0",
  description: "Bài học A1→A2 ngắn, dễ hiểu, giải thích bằng tiếng Việt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
