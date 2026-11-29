import type { Metadata, Viewport } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Mở lời: học tiếng Anh từ gốc", description: "Bài học tiếng Anh ngắn, dễ hiểu cho người mất gốc." };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="vi" suppressHydrationWarning><body><Shell>{children}</Shell></body></html>;
}
