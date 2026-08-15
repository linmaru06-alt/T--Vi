import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header, MobileNav } from "./site-shell";

describe("navigation contract", () => {
  it("renders the canonical Stitch desktop navigation", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Trang chủ" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Lá số của tôi" })).toHaveAttribute("href", "/la-so-cua-toi");
    expect(screen.getByRole("link", { name: "Khám phá" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cộng đồng" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Chuyên gia" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Tài khoản" })).toBeInTheDocument();
  });

  it("renders the canonical four-item mobile navigation", () => {
    render(<MobileNav />);
    expect(screen.getAllByRole("link")).toHaveLength(4);
    expect(screen.getByRole("link", { name: "Cố vấn AI" })).toHaveAttribute("href", "/la-so");
  });
});
