import type { Metadata } from "next";
import Link from "next/link";
import { ChartWorkspace } from "@/components/chart-workspace";
import { PageIntro } from "@/components/site-shell";

export const metadata: Metadata = { title: "Lá số & Luận giải AI" };
export default function ChartPage() { return <div className="container"><PageIntro eyebrow="Không gian lá số" title="Lá số & Luận giải AI" description="Chọn từng cung để xem cấu trúc và đặt câu hỏi theo đúng ngữ cảnh." action={<Link className="btn btn-secondary" href="/la-so-cua-toi">Kho lá số</Link>}/><ChartWorkspace/></div>; }
