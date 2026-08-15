import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm, LoginFooter } from "@/features/auth/auth-form";
import { signInAction } from "@/features/auth/actions";

export const metadata: Metadata = { title: "Đăng nhập" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <div className="auth-wrap final-auth"><div className="auth-brand">Tử Vi AI</div><p className="auth-tagline">Kết hợp trí tuệ cổ xưa và công nghệ</p><section className="auth-card card"><h1><span className="desktop-auth-title">An Tâm Tử Vi AI</span><span className="mobile-auth-title">Đăng nhập</span></h1><p className="desktop-auth-title">Hành trình khám phá bản thân bắt đầu từ đây.</p><AuthForm action={signInAction} next={next} fields={[{name:"email",label:"Email",type:"email",autoComplete:"email",placeholder:"Nhập địa chỉ email"},{name:"password",label:"Mật khẩu",type:"password",autoComplete:"current-password",placeholder:"Nhập mật khẩu"}]} submitLabel="Đăng nhập →" pendingLabel="Đang đăng nhập…" footer={<><div className="auth-help"><Link className="muted" href="/quen-mat-khau">Quên mật khẩu?</Link></div><LoginFooter/></>}/></section><p className="auth-terms">Bằng cách đăng nhập, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của chúng tôi.</p></div>;
}
