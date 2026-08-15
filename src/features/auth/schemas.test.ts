import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema, resetPasswordSchema } from "./schemas";

describe("auth schemas", () => {
  it("accepts a valid login", () => {
    expect(loginSchema.safeParse({ email: "ban@example.com", password: "matkhau123" }).success).toBe(true);
  });

  it("normalizes email and display name", () => {
    const result = registerSchema.parse({ name: "  Minh An  ", email: "  ban@example.com ", password: "matkhau123" });
    expect(result).toMatchObject({ name: "Minh An", email: "ban@example.com" });
  });

  it("rejects weak passwords", () => {
    expect(loginSchema.safeParse({ email: "ban@example.com", password: "123" }).success).toBe(false);
  });

  it("rejects mismatched reset passwords", () => {
    expect(resetPasswordSchema.safeParse({ password: "matkhau123", confirmPassword: "khacmatkhau" }).success).toBe(false);
  });
});
