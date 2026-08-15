"use client";

import { useEffect, useState } from "react";
import { demoPalaces } from "@/lib/demo-data";
import { defaultBirthInput } from "@/lib/demo-data";
import { readActiveBirthProfile } from "@/features/birth-profile/local-store";
import type { BirthInput } from "@/lib/types";
import { Icon } from "./icons";

export function ChartWorkspace() {
  const [active, setActive] = useState(demoPalaces[0]);
  const [profile, setProfile] = useState<BirthInput>(defaultBirthInput);
  useEffect(() => { const saved = readActiveBirthProfile(); if (saved) setProfile(saved); }, []);
  return <div className="chart-layout">
    <section className="chart-card card" aria-label="Lá số Tử Vi minh họa">
      <div className="chart-grid">
        {demoPalaces.map((palace, index) => <button className={`palace p-${index + 1}${active.id === palace.id ? " active" : ""}`} key={palace.id} onClick={() => setActive(palace)} aria-pressed={active.id === palace.id}><h3>{palace.name}</h3><small>{palace.earthlyBranch}</small><div className="star-major">{palace.stars[0].name}</div><div className="star-support">{palace.stars[1].name}</div></button>)}
        <div className="chart-center"><div><span>AN TÂM TỬ VI AI</span><strong>{profile.displayName}</strong><span>{new Intl.DateTimeFormat("vi-VN").format(new Date(`${profile.birthDate}T12:00:00`))} · Engine chưa kích hoạt</span></div></div>
      </div>
    </section>
    <aside className="ai-panel card">
      <span className="ai-badge"><Icon name="sparkle" width="17"/> Cố vấn AI</span>
      <h2>Cung {active.name}</h2>
      <p>Bạn đang xem cung {active.name}, tại {active.earthlyBranch}, với các sao minh họa {active.stars.map((star) => star.name).join(" và ")}.</p>
      <div className="insight"><strong>Nội dung đang được chuẩn bị</strong><p>Luận giải sẽ xuất hiện sau khi bộ quy tắc Tử Vi và nguồn kiến thức được chuyên gia xác nhận.</p></div>
      <div className="suggestions"><button className="chip">Ý nghĩa cung này?</button><button className="chip">Các sao nổi bật?</button><button className="chip">Điều nên suy ngẫm?</button></div>
      <p className="disclaimer">Nội dung AI chỉ nhằm mục đích tham khảo và tự chiêm nghiệm, không thay thế tư vấn y tế, tài chính hoặc pháp lý.</p>
    </aside>
  </div>;
}
