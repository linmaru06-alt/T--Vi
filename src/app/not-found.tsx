import Link from "next/link";

export default function NotFound() {
  return <div className="state-page container narrow"><div className="state-symbol">404</div><p className="eyebrow">Không tìm thấy trang</p><h1>Đường dẫn này không tồn tại</h1><p>Nội dung có thể đã được di chuyển hoặc đường dẫn chưa chính xác.</p><Link className="btn btn-primary" href="/">Trở về trang chủ</Link></div>;
}
