import { z } from "zod";

const email = z.string().trim().email("Email chưa đúng định dạng.").max(254);
const password = z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự.").max(72);

export const loginSchema = z.object({ email, password });

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Tên hiển thị cần ít nhất 2 ký tự.").max(80),
  email,
  password,
});

export const forgotPasswordSchema = z.object({ email });
export const resetPasswordSchema = z
  .object({ password, confirmPassword: z.string() })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận chưa khớp.",
    path: ["confirmPassword"],
  });

export type AuthActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export const initialAuthState: AuthActionState = { status: "idle" };
