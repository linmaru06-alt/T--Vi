import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm, LoginFooter } from "@/features/auth/auth-form";
import { signInAction } from "@/features/auth/actions";

export const metadata: Metadata = { title: "Đăng nhập" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <div className="auth-wrap"><section className="auth-card card"><p className="eyebrow">Chào mừng trở lại</p><h1>Đăng nhập</h1><p>Tiếp tục hành trình khám phá và quản lý dữ liệu riêng tư của bạn.</p><AuthForm action={signInAction} next={next} fields={[{name:"email",label:"Email",type:"email",autoComplete:"email",placeholder:"ban@example.com"},{name:"password",label:"Mật khẩu",type:"password",autoComplete:"current-password",placeholder:"Ít nhất 8 ký tự"}]} submitLabel="Đăng nhập" pendingLabel="Đang đăng nhập…" footer={<><div className="auth-help"><Link className="muted" href="/quen-mat-khau">Quên mật khẩu?</Link></div><LoginFooter/></>}/></section></div>;
}
