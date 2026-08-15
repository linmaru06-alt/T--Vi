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
  return <Link className="brand" href="/" aria-label="Tử Vi AI — Trang chủ"><strong>Tử Vi<br className="desktop-brand-break"/> AI</strong></Link>;
}

export function Header() {
  return <header className="site-header"><div className="header-inner"><button className="mobile-menu-button" type="button" aria-label="Mở menu"><Icon name="menu" width="28"/></button><Logo/><nav className="desktop-nav" aria-label="Điều hướng chính">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/tai-khoan">Tài khoản</Link></nav><div className="header-actions" aria-hidden="true"><span>▣</span><span>♢</span></div><Link href="/#lap-la-so" className="header-cta">Lập lá số miễn phí</Link><Link href="/dang-nhap" className="account-link" aria-label="Đăng nhập"><Icon name="user" width="26"/></Link></div></header>;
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
