import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/features/auth/auth-form";
import { signUpAction } from "@/features/auth/actions";

export const metadata: Metadata = { title: "Đăng ký" };
export default function RegisterPage() { return <div className="auth-wrap"><section className="auth-card card"><p className="eyebrow">Bắt đầu cùng An Tâm</p><h1>Tạo tài khoản</h1><p>Dùng email để lưu và quản lý các lá số của bạn.</p><AuthForm action={signUpAction} fields={[{name:"name",label:"Tên hiển thị",autoComplete:"name",placeholder:"Bạn muốn được gọi là gì?"},{name:"email",label:"Email",type:"email",autoComplete:"email",placeholder:"ban@example.com"},{name:"password",label:"Mật khẩu",type:"password",autoComplete:"new-password",placeholder:"Ít nhất 8 ký tự"}]} submitLabel="Tạo tài khoản" pendingLabel="Đang tạo…" footer={<p className="auth-meta">Đã có tài khoản? <Link href="/dang-nhap">Đăng nhập</Link></p>}/></section></div>; }
