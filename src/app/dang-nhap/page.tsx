import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Đăng nhập" };
export default function LoginPage() { return <div className="auth-wrap"><section className="auth-card card"><p className="eyebrow">Chào mừng trở lại</p><h1>Đăng nhập</h1><p>Tiếp tục hành trình khám phá và quản lý dữ liệu riêng tư của bạn.</p><form><div className="field"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" required placeholder="ban@example.com"/></div><div className="field"><label htmlFor="password">Mật khẩu</label><input id="password" type="password" autoComplete="current-password" required placeholder="Ít nhất 8 ký tự"/></div><div style={{textAlign:"right"}}><a className="muted" href="#">Quên mật khẩu?</a></div><button className="btn btn-primary" type="submit">Đăng nhập</button></form><p className="auth-meta">Chưa có tài khoản? <Link href="/dang-ky">Đăng ký miễn phí</Link></p></section></div>; }
