import Link from "next/link";
import { Icon } from "./icons";

const nav = [
  ["Trang chủ", "/", "home"],
  ["Lá số của tôi", "/la-so-cua-toi", "chart"],
  ["Khám phá", "/kham-pha", "book"],
  ["Cộng đồng", "/cong-dong", "users"],
  ["Chuyên gia", "/chuyen-gia", "expert"],
] as const;

export function Logo() {
  return <Link className="brand" href="/" aria-label="An Tâm Tử Vi AI — Trang chủ"><span className="brand-mark">安</span><span><strong>An Tâm</strong><small>Tử Vi AI</small></span></Link>;
}

export function Header() {
  return <header className="site-header"><div className="header-inner"><Logo/><nav className="desktop-nav" aria-label="Điều hướng chính">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><Link href="/dang-nhap" className="account-link"><Icon name="user" width="19"/> <span>Tài khoản</span></Link></div></header>;
}

export function MobileNav() {
  const mobile = [["Trang chủ", "/", "home"], ["Lá số", "/la-so-cua-toi", "chart"], ["Cố vấn AI", "/la-so", "sparkle"], ["Cá nhân", "/tai-khoan", "user"]] as const;
  return <nav className="mobile-nav" aria-label="Điều hướng di động">{mobile.map(([label, href, icon]) => <Link href={href} key={href}><Icon name={icon} width="21"/><span>{label}</span></Link>)}</nav>;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><Header/><main>{children}</main><MobileNav/></>;
}

export function PageIntro({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: React.ReactNode }) {
  return <div className="page-intro"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>;
}
