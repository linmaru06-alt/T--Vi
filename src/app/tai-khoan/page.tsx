import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/site-shell";
import { signOutAction } from "@/features/auth/actions";
import { isSupabaseConfigured } from "@/infrastructure/supabase/env";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export const metadata: Metadata = { title: "Tài khoản" };
export default async function DashboardPage() {
  const configured = isSupabaseConfigured();
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
  if (configured && !user) redirect("/dang-nhap?next=/tai-khoan");

  const displayName = typeof user?.user_metadata.display_name === "string" ? user.user_metadata.display_name : user?.email ?? "Minh An";
  return <div className="container"><PageIntro eyebrow="Tổng quan cá nhân" title={`Xin chào, ${displayName}`} description="Quản lý lá số, lịch sử AI và những nội dung bạn đã lưu." action={user ? <form action={signOutAction}><button className="btn btn-secondary">Đăng xuất</button></form> : undefined}/>{!configured && <p className="config-notice" role="status"><strong>Chế độ giao diện:</strong> thêm biến Supabase vào <code>.env.local</code> để bật đăng nhập và dữ liệu thật.</p>}<div className="grid dashboard-grid"><aside className="sidebar card"><a href="#">Tổng quan</a><Link href="/la-so-cua-toi">Lá số của tôi</Link><a href="#">Lịch sử AI</a><a href="#">Bài viết đã lưu</a><a href="#">Hoạt động cộng đồng</a><a href="#">Quyền riêng tư</a></aside><section><div className="grid stats"><article className="stat card"><strong>03</strong><span>Lá số đang lưu</span></article><article className="stat card"><strong>12</strong><span>Phiên hỏi đáp AI</span></article><article className="stat card"><strong>08</strong><span>Bài viết đã lưu</span></article></div><div className="activity card"><h2>Hoạt động gần đây</h2><div className="activity-item"><span className="icon-box">命</span><div><strong>Đã mở “Lá số của tôi”</strong><div className="muted">Hôm nay, 09:24</div></div></div><div className="activity-item"><span className="icon-box">文</span><div><strong>Đã lưu bài “Cung Mệnh nói lên điều gì?”</strong><div className="muted">Hôm qua, 20:16</div></div></div><div className="activity-item"><span className="icon-box">✦</span><div><strong>Đã xem phần giải thích cung Quan Lộc</strong><div className="muted">3 ngày trước</div></div></div></div></section></div></div>;
}
