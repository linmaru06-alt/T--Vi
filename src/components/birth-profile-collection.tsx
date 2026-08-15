"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { Icon } from "./icons";
import { deleteBirthProfileAction } from "@/features/birth-profile/actions";
import { readLocalBirthProfiles, removeLocalBirthProfile, setActiveBirthProfile, type LocalBirthProfile } from "@/features/birth-profile/local-store";
import type { BirthProfileRecord } from "@/features/birth-profile/schemas";

type DisplayProfile = LocalBirthProfile | BirthProfileRecord;
const relationLabels = { self: "Bản thân", family: "Gia đình", friend: "Bạn bè", other: "Khác" } as const;

export function BirthProfileCollection({ serverProfiles }: { serverProfiles: BirthProfileRecord[] }) {
  const [localProfiles, setLocalProfiles] = useState<LocalBirthProfile[]>([]);
  const [query, setQuery] = useState("");
  const [relation, setRelation] = useState("all");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => setLocalProfiles(readLocalBirthProfiles()), []);

  const profiles = useMemo(() => [...serverProfiles, ...localProfiles]
    .filter((profile) => relation === "all" || profile.relation === relation)
    .filter((profile) => profile.displayName.toLocaleLowerCase("vi").includes(query.trim().toLocaleLowerCase("vi")))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [localProfiles, query, relation, serverProfiles]);

  function remove(profile: DisplayProfile) {
    if (!window.confirm(`Xóa “${profile.displayName}”?`)) return;
    if (localProfiles.some((item) => item.id === profile.id)) {
      removeLocalBirthProfile(profile.id);
      setLocalProfiles(readLocalBirthProfiles());
      setMessage("Đã xóa lá số khỏi thiết bị này.");
      return;
    }
    startTransition(async () => {
      const result = await deleteBirthProfileAction(profile.id);
      setMessage(result.message ?? "Đã xử lý yêu cầu.");
      if (result.status === "success") window.location.reload();
    });
  }

  return <>
    <div className="toolbar">
      <label className="search"><Icon name="search" width="18"/><span className="sr-only">Tìm kiếm</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm theo tên lá số..."/></label>
      <select className="btn btn-secondary" aria-label="Lọc theo quan hệ" value={relation} onChange={(event) => setRelation(event.target.value)}><option value="all">Tất cả quan hệ</option><option value="self">Bản thân</option><option value="family">Gia đình</option><option value="friend">Bạn bè</option><option value="other">Khác</option></select>
    </div>
    {message && <p className="form-status success" role="status">{message}</p>}
    {profiles.length === 0 ? <section className="card collection-empty"><div className="tile-symbol">命</div><h2>Chưa có lá số nào</h2><p>Hãy tạo lá số đầu tiên. Thông tin sẽ xuất hiện tại đây sau khi bạn xác nhận.</p><Link href="/#lap-la-so" className="btn btn-primary">Tạo lá số mới</Link></section> : <div className="grid collection-grid" style={{marginTop:24}}>{profiles.map((profile) => <article className="chart-tile card" key={profile.id}><div className="tile-top"><span className="tag">{relationLabels[profile.relation]}</span><button className="kebab" disabled={pending} onClick={() => remove(profile)} aria-label={`Xóa ${profile.displayName}`}>×</button></div><div className="tile-symbol">{profile.relation === "self" ? "命" : profile.relation === "family" ? "福" : "友"}</div><h3>{profile.displayName}</h3><div className="meta"><span>{new Intl.DateTimeFormat("vi-VN").format(new Date(`${profile.birthDate}T12:00:00`))}</span><span>·</span><span>{profile.timezone}</span></div><Link className="btn btn-ghost" href={`/la-so?profileId=${profile.id}`} onClick={() => setActiveBirthProfile(profile)}>Mở lá số <Icon name="arrow" width="16"/></Link></article>)}</div>}
  </>;
}
