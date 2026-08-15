import type { Metadata } from "next";
import { articles } from "@/lib/demo-data";
import { Icon } from "@/components/icons";
import { PageIntro } from "@/components/site-shell";

export const metadata: Metadata = { title: "Khám phá bài viết" };
export default function ExplorePage() { return <div className="container"><PageIntro eyebrow="Kho kiến thức" title="Khám phá Tử Vi" description="Những bài viết nhập môn được tổ chức theo chủ đề để bạn học từng bước, không bị choáng ngợp."/><div className="toolbar"><label className="search"><Icon name="search" width="18"/><span className="sr-only">Tìm kiếm bài viết</span><input placeholder="Tìm bài viết, cung hoặc sao..."/></label>{["Tất cả", "Nhập môn", "12 cung", "Chính tinh"].map((label, index) => <button className={index === 0 ? "btn btn-primary" : "btn btn-secondary"} key={label}>{label}</button>)}</div><div className="grid article-grid" style={{marginTop:24}}>{articles.map((article, index) => <article className="article-card card" key={article.title}><div className="article-image" aria-hidden="true">{["道", "命", "星"][index]}</div><div className="article-body"><span className="tag">{article.tag}</span><h2>{article.title}</h2><p>{article.description}</p><div className="article-foot"><span>{article.time}</span><span>Đọc bài →</span></div></div></article>)}</div></div>; }
