"use client";

import { useEffect, useState } from "react";
import { demoPalaces } from "@/lib/demo-data";
import { defaultBirthInput } from "@/lib/demo-data";
import { readActiveBirthProfile } from "@/features/birth-profile/local-store";
import type { BirthInput } from "@/lib/types";
import { getPalaceInterpretation } from "@/lib/palace-interpretations";
import { Icon } from "./icons";

export function ChartWorkspace() {
  const [active, setActive] = useState(demoPalaces[0]);
  const [profile, setProfile] = useState<BirthInput>(defaultBirthInput);
  const [view, setView] = useState<"overview" | "strengths" | "reflection">("overview");
  useEffect(() => { const saved = readActiveBirthProfile(); if (saved) setProfile(saved); }, []);
  const interpretation = getPalaceInterpretation(active.id);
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
      <div className="suggestions" role="tablist" aria-label="Nội dung luận giải"><button className="chip" aria-selected={view === "overview"} onClick={() => setView("overview")}>Tổng quan</button><button className="chip" aria-selected={view === "strengths"} onClick={() => setView("strengths")}>Điểm nổi bật</button><button className="chip" aria-selected={view === "reflection"} onClick={() => setView("reflection")}>Tự suy ngẫm</button></div>
      {view === "overview" && <div className="insight"><strong>Góc nhìn tổng quan</strong><p>{interpretation.summary}</p><small>Nội dung theo ý nghĩa chung của cung, chưa phải luận giải cá nhân hóa.</small></div>}
      {view === "strengths" && <div className="interpretation-columns"><div><strong>Điểm có thể khai thác</strong><ul>{interpretation.strengths.map((item) => <li key={item}>{item}</li>)}</ul></div><div><strong>Điều cần lưu ý</strong><ul>{interpretation.cautions.map((item) => <li key={item}>{item}</li>)}</ul></div></div>}
      {view === "reflection" && <div className="insight reflection"><strong>Câu hỏi dành cho bạn</strong><p>{interpretation.reflection}</p></div>}
      <div className="source-note"><strong>Nguồn &amp; phương pháp</strong><p>Diễn giải nhập môn được biên soạn lại theo chủ đề 12 cung. Vị trí sao hiện là dữ liệu giao diện minh họa và chưa được Engine chuyên môn xác nhận.</p></div>
      <p className="disclaimer">Nội dung AI chỉ nhằm mục đích tham khảo và tự chiêm nghiệm, không thay thế tư vấn y tế, tài chính hoặc pháp lý.</p>
    </aside>
  </div>;
}
