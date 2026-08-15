"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className="state-page container narrow"><div className="state-symbol">!</div><p className="eyebrow">Đã có lỗi xảy ra</p><h1>Chúng mình chưa thể tải nội dung</h1><p>Vui lòng thử lại. Nếu lỗi vẫn tiếp diễn, hãy quay lại sau và không nhập lại dữ liệu nhạy cảm vào phần mô tả lỗi.</p><button className="btn btn-primary" onClick={reset}>Thử lại</button></div>;
}
