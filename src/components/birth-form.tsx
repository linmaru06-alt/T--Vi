"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "./icons";
import { defaultBirthInput } from "@/lib/demo-data";
import type { BirthInput } from "@/lib/types";

export function BirthForm() {
  const router = useRouter();
  const [form, setForm] = useState<BirthInput>(defaultBirthInput);

  function update<K extends keyof BirthInput>(key: K, value: BirthInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sessionStorage.setItem("an-tam.birth-input", JSON.stringify(form));
    router.push("/xac-nhan");
  }

  return <form className="birth-card card final-birth-form" onSubmit={submit}>
    <div className="form-grid">
      <div className="field field-name"><label htmlFor="displayName">Tên lá số</label><input id="displayName" required value={form.displayName} onChange={(e) => update("displayName", e.target.value)} placeholder="Nhập tên lá số" /></div>
      <div className="field field-relation"><label htmlFor="relation">Quan hệ</label><select id="relation" value={form.relation} onChange={(e) => update("relation", e.target.value as BirthInput["relation"])}><option value="self">Bản thân</option><option value="family">Gia đình</option><option value="friend">Bạn bè</option><option value="other">Khác</option></select></div>
      <div className="field field-gender"><label htmlFor="gender">Giới tính</label><select id="gender" value={form.gender} onChange={(e) => update("gender", e.target.value as BirthInput["gender"])}><option value="male">Nam</option><option value="female">Nữ</option><option value="other">Khác</option></select><div className="mobile-segment" role="group" aria-label="Giới tính"><button type="button" aria-pressed={form.gender === "male"} onClick={() => update("gender", "male")}>Nam</button><button type="button" aria-pressed={form.gender === "female"} onClick={() => update("gender", "female")}>Nữ</button></div></div>
      <div className="field field-date"><label htmlFor="birthDate">Ngày sinh</label><input id="birthDate" type="date" required value={form.birthDate} onChange={(e) => update("birthDate", e.target.value)} /></div>
      <div className="field field-calendar"><label htmlFor="calendarType">Loại lịch</label><select id="calendarType" value={form.calendarType} onChange={(e) => update("calendarType", e.target.value as BirthInput["calendarType"])}><option value="solar">Dương lịch</option><option value="lunar">Âm lịch</option></select><div className="mobile-segment" role="group" aria-label="Loại lịch"><button type="button" aria-pressed={form.calendarType === "solar"} onClick={() => update("calendarType", "solar")}>Dương lịch</button><button type="button" aria-pressed={form.calendarType === "lunar"} onClick={() => update("calendarType", "lunar")}>Âm lịch</button></div></div>
      <div className="field field-time"><label htmlFor="birthTime">Giờ sinh</label><input id="birthTime" type="time" required={form.timeAccuracy !== "unknown"} value={form.birthTime} onChange={(e) => update("birthTime", e.target.value)} /></div>
      <div className="field field-accuracy"><label htmlFor="timeAccuracy">Độ chính xác giờ sinh</label><select id="timeAccuracy" value={form.timeAccuracy} onChange={(e) => update("timeAccuracy", e.target.value as BirthInput["timeAccuracy"])}><option value="exact">Chính xác</option><option value="approximate">Khoảng chừng</option><option value="unknown">Không chắc chắn</option></select></div>
      <div className="field field-place"><label htmlFor="birthPlace">Nơi sinh</label><input id="birthPlace" required value={form.birthPlace} onChange={(e) => update("birthPlace", e.target.value)} placeholder="Tỉnh/Thành phố" /></div>
      <div className="field field-timezone"><label htmlFor="timezone">Múi giờ</label><select id="timezone" value={form.timezone} onChange={(e) => update("timezone", e.target.value)}><option value="Asia/Ho_Chi_Minh">GMT+7 — Việt Nam</option><option value="Asia/Bangkok">GMT+7 — Bangkok</option><option value="Asia/Tokyo">GMT+9 — Tokyo</option><option value="Europe/London">GMT+0 — London</option></select></div>
    </div>
    <p className="privacy-note"><span aria-hidden="true">♙</span><span>Thông tin của bạn được bảo mật tuyệt đối. Chúng tôi không chia sẻ dữ liệu cá nhân cho bên thứ ba.</span></p>
    <button className="btn btn-primary" type="submit">Tiếp tục xác nhận <Icon name="arrow" width="18" /></button>
  </form>;
}
