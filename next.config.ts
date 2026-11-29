import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Xuất web tĩnh vào thư mục out/ để đăng lên GitHub Pages
  output: "export",
  // GitHub Pages phục vụ dự án tại /<tên-repo>; để trống khi chạy local
  basePath: process.env.PAGES_BASE_PATH || "",
  trailingSlash: true,
  env: { APP_ENV: process.env.APP_ENV ?? "local" },
};

export default nextConfig;
