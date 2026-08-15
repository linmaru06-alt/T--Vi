import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UI States",
  robots: { index: false, follow: false },
};

const states = [
  { name: "Loading / Skeleton", body: <div><div className="state-demo-skeleton wide"/><div className="state-demo-skeleton"/></div> },
  { name: "Empty", body: <p>Chưa có dữ liệu. Hãy tạo lá số đầu tiên để bắt đầu.</p> },
  { name: "Error", body: <p className="state-error">Không thể tải dữ liệu. Vui lòng thử lại.</p> },
  { name: "Success", body: <p className="state-success">Thông tin đã được lưu thành công.</p> },
  { name: "Disabled", body: <button className="btn btn-primary" disabled>Đang xử lý…</button> },
  { name: "Validation error", body: <div className="field"><label htmlFor="state-email">Email</label><input id="state-email" aria-invalid="true" value="email-khong-hop-le" readOnly/><small className="state-error">Hãy nhập đúng định dạng email.</small></div> },
];

export default function UiStatesPage() {
  return <div className="container"><div className="page-intro"><div><p className="eyebrow">Google Stitch handoff</p><h1>UI States</h1><p>Catalog nội bộ phục vụ visual QA cho Web và Mobile. Không dùng như trang sản phẩm công khai.</p></div></div><div className="ui-state-grid">{states.map((state) => <section className="card ui-state-card" key={state.name}><h2>{state.name}</h2>{state.body}</section>)}</div></div>;
}
