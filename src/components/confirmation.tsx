"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { defaultBirthInput } from "@/lib/demo-data";
import type { BirthInput } from "@/lib/types";

const relationLabels = { self: "Bản thân", family: "Gia đình", friend: "Bạn bè", other: "Khác" };
const genderLabels = { female: "Nữ", male: "Nam", other: "Khác" };

export function Confirmation() {
  const router = useRouter();
  const [data, setData] = useState<BirthInput>(defaultBirthInput);
  useEffect(() => {
    const saved = sessionStorage.getItem("an-tam.birth-input");
    if (!saved) return;
    const frame = requestAnimationFrame(() => setData(JSON.parse(saved) as BirthInput));
    return () => cancelAnimationFrame(frame);
  }, []);

  function createChart() {
    localStorage.setItem("an-tam.latest-chart", JSON.stringify({ ...data, createdAt: new Date().toISOString() }));
    router.push("/la-so");
  }

  return <div className="summary-card card">
    <section className="summary-section"><h2>Thông tin cơ bản</h2><dl><div className="summary-row"><dt>Tên lá số</dt><dd>{data.displayName}</dd></div><div className="summary-row"><dt>Quan hệ</dt><dd>{relationLabels[data.relation]}</dd></div><div className="summary-row"><dt>Giới tính</dt><dd>{genderLabels[data.gender]}</dd></div></dl></section>
    <section className="summary-section"><h2>Ngày giờ sinh</h2><dl><div className="summary-row"><dt>Ngày sinh</dt><dd>{new Intl.DateTimeFormat("vi-VN").format(new Date(`${data.birthDate}T12:00:00`))} · {data.calendarType === "solar" ? "Dương lịch" : "Âm lịch"}</dd></div><div className="summary-row"><dt>Giờ sinh</dt><dd>{data.birthTime} · {data.timeAccuracy === "exact" ? "Chính xác" : data.timeAccuracy === "approximate" ? "Khoảng chừng" : "Không chắc chắn"}</dd></div><div className="summary-row"><dt>Nơi sinh</dt><dd>{data.birthPlace}</dd></div><div className="summary-row"><dt>Múi giờ</dt><dd>{data.timezone}</dd></div></dl></section>
    <section className="summary-section"><div className="warning">Hãy kiểm tra kỹ ngày, giờ, múi giờ và nơi sinh. Những dữ liệu này ảnh hưởng trực tiếp đến việc lập lá số.</div></section>
    <div className="action-row"><Link href="/" className="btn btn-secondary">Quay lại chỉnh sửa</Link><button className="btn btn-primary" onClick={createChart}>Xác nhận &amp; lập lá số</button></div>
  </div>;
}
