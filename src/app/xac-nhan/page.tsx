import type { Metadata } from "next";
import { Confirmation } from "@/components/confirmation";
import { PageIntro } from "@/components/site-shell";

export const metadata: Metadata = { title: "Xác nhận thông tin" };
export default function ConfirmPage() { return <div className="container narrow"><PageIntro eyebrow="Bước 2/2" title="Xác nhận thông tin" description="Một lần kiểm tra kỹ giúp lá số được lập theo đúng dữ liệu bạn cung cấp."/><Confirmation/></div>; }
