import Link from "next/link";
export default function NotFound() {
  return <div className="page"><h1>Không có trang này</h1><Link className="button primary" href="/">Về trang chủ</Link></div>;
}
