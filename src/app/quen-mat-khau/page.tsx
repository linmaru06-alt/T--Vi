import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/features/auth/auth-form";
import { forgotPasswordAction } from "@/features/auth/actions";

export const metadata: Metadata = { title: "Quên mật khẩu" };

export default function ForgotPasswordPage() {
  return <div className="auth-wrap"><section className="auth-card card"><p className="eyebrow">Khôi phục tài khoản</p><h1>Quên mật khẩu</h1><p>Nhập email và chúng tôi sẽ gửi liên kết đặt lại mật khẩu.</p><AuthForm action={forgotPasswordAction} fields={[{name:"email",label:"Email",type:"email",autoComplete:"email",placeholder:"ban@example.com"}]} submitLabel="Gửi liên kết" pendingLabel="Đang gửi…" footer={<p className="auth-meta"><Link href="/dang-nhap">Quay lại đăng nhập</Link></p>}/></section></div>;
}
