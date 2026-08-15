import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@/styles/tokens.css";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: { default: "An Tâm Tử Vi AI", template: "%s | An Tâm" },
  description: "Không gian khám phá lá số Tử Vi theo hướng rõ ràng, riêng tư và có trách nhiệm.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body><SiteShell>{children}</SiteShell></body></html>;
}
