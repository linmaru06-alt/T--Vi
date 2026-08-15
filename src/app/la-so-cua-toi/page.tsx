import type { Metadata } from "next";
import Link from "next/link";
import { BirthProfileCollection } from "@/components/birth-profile-collection";
import { PageIntro } from "@/components/site-shell";
import { listMyBirthProfiles } from "@/features/birth-profile/actions";

export const metadata: Metadata = { title: "Lá số của tôi" };
export default async function CollectionPage() { const profiles = await listMyBirthProfiles(); return <div className="container"><PageIntro eyebrow="Không gian riêng tư" title="Lá số của tôi" description="Lưu trữ và mở lại những lá số bạn được phép quản lý." action={<Link href="/#lap-la-so" className="btn btn-primary">+ Tạo lá số mới</Link>}/><BirthProfileCollection serverProfiles={profiles}/></div>; }
