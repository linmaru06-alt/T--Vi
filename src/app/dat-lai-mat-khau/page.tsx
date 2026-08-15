import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/features/auth/auth-form";
import { resetPasswordAction } from "@/features/auth/actions";

export const metadata: Metadata = { title: "Đặt lại mật khẩu" };

export default function ResetPasswordPage() {
  return <div className="auth-wrap"><section className="auth-card card"><p className="eyebrow">Bảo mật tài khoản</p><h1>Mật khẩu mới</h1><p>Chọn mật khẩu dài ít nhất 8 ký tự.</p><AuthForm action={resetPasswordAction} fields={[{name:"password",label:"Mật khẩu mới",type:"password",autoComplete:"new-password"},{name:"confirmPassword",label:"Xác nhận mật khẩu",type:"password",autoComplete:"new-password"}]} submitLabel="Cập nhật mật khẩu" pendingLabel="Đang cập nhật…" footer={<p className="auth-meta"><Link href="/tai-khoan">Tiếp tục vào tài khoản</Link></p>}/></section></div>;
}
