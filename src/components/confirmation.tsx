"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { defaultBirthInput } from "@/lib/demo-data";
import type { BirthInput } from "@/lib/types";
import { createBirthProfileAction } from "@/features/birth-profile/actions";
import { birthProfileSchema, type BirthProfileActionState } from "@/features/birth-profile/schemas";
import { saveLocalBirthProfile } from "@/features/birth-profile/local-store";

const relationLabels = { self: "Bản thân", family: "Gia đình", friend: "Bạn bè", other: "Khác" };
const genderLabels = { female: "Nữ", male: "Nam", other: "Khác" };

const initialActionState: BirthProfileActionState = { status: "idle" };

export function Confirmation({ persistenceEnabled }: { persistenceEnabled: boolean }) {
  const router = useRouter();
  const [data, setData] = useState<BirthInput>(defaultBirthInput);
  const [draftError, setDraftError] = useState("");
  const [state, formAction, pending] = useActionState(createBirthProfileAction, initialActionState);

  useEffect(() => {
    const saved = sessionStorage.getItem("an-tam.birth-input");
    if (!saved) {
      setDraftError("Không tìm thấy thông tin vừa nhập. Vui lòng quay lại kiểm tra.");
      return;
    }

    let parsedDraft: unknown;
    try {
      parsedDraft = JSON.parse(saved);
    } catch {
      setDraftError("Thông tin tạm đã hỏng. Vui lòng nhập lại.");
      return;
    }

    const parsed = birthProfileSchema.safeParse(parsedDraft);
    if (!parsed.success) {
      setDraftError("Thông tin tạm chưa hợp lệ. Vui lòng nhập lại.");
      return;
    }

    const frame = requestAnimationFrame(() => setData(parsed.data));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (state.status !== "success") return;
    sessionStorage.removeItem("an-tam.birth-input");
    router.push(`/la-so?profileId=${state.profileId}`);
  }, [router, state]);

  function createChart() {
    const profile = saveLocalBirthProfile(data);
    sessionStorage.removeItem("an-tam.birth-input");
    router.push(`/la-so?profileId=${profile.id}`);
  }

  return <form className="summary-card card" action={persistenceEnabled ? formAction : undefined} onSubmit={persistenceEnabled ? undefined : (event) => { event.preventDefault(); createChart(); }}>
    {Object.entries(data).map(([key, value]) => <input key={key} type="hidden" name={key} value={String(value)} />)}
    <section className="summary-section"><h2>Thông tin cơ bản</h2><dl><div className="summary-row"><dt>Tên lá số</dt><dd>{data.displayName}</dd></div><div className="summary-row"><dt>Quan hệ</dt><dd>{relationLabels[data.relation]}</dd></div><div className="summary-row"><dt>Giới tính</dt><dd>{genderLabels[data.gender]}</dd></div></dl></section>
    <section className="summary-section"><h2>Ngày giờ sinh</h2><dl><div className="summary-row"><dt>Ngày sinh</dt><dd>{new Intl.DateTimeFormat("vi-VN").format(new Date(`${data.birthDate}T12:00:00`))} · {data.calendarType === "solar" ? "Dương lịch" : "Âm lịch"}</dd></div><div className="summary-row"><dt>Giờ sinh</dt><dd>{data.birthTime} · {data.timeAccuracy === "exact" ? "Chính xác" : data.timeAccuracy === "approximate" ? "Khoảng chừng" : "Không chắc chắn"}</dd></div><div className="summary-row"><dt>Nơi sinh</dt><dd>{data.birthPlace}</dd></div><div className="summary-row"><dt>Múi giờ</dt><dd>{data.timezone}</dd></div></dl></section>
    <section className="summary-section"><div className="warning">Hãy kiểm tra kỹ ngày, giờ, múi giờ và nơi sinh. Những dữ liệu này ảnh hưởng trực tiếp đến việc lập lá số.</div></section>
    {!persistenceEnabled && <p className="config-notice">Chế độ xem trước: cấu hình Supabase để lưu hồ sơ vào tài khoản.</p>}
    {(draftError || state.message) && <p className={`form-status ${state.status === "success" ? "success" : "error"}`} role={state.status === "error" || draftError ? "alert" : "status"} aria-live="polite">{draftError || state.message}</p>}
    <div className="action-row"><Link href="/#lap-la-so" className="btn btn-secondary">Quay lại chỉnh sửa</Link><button className="btn btn-primary" type="submit" disabled={pending || Boolean(draftError)}>{pending ? "Đang lưu..." : "Xác nhận & lập lá số"}</button></div>
  </form>;
}
