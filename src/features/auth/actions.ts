"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  type AuthActionState,
} from "./schemas";

const notConfigured: AuthActionState = {
  status: "error",
  message: "Supabase chưa được cấu hình. Hãy điền URL và publishable key trong .env.local.",
};

function validationError(error: { flatten: () => { fieldErrors: Record<string, string[]> } }): AuthActionState {
  return { status: "error", message: "Vui lòng kiểm tra lại thông tin.", fieldErrors: error.flatten().fieldErrors };
}

function safeNextPath(value: FormDataEntryValue | null) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")
    ? value
    : "/tai-khoan";
}

export async function signInAction(_state: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return validationError(parsed.error);
  const supabase = await createSupabaseServerClient();
  if (!supabase) return notConfigured;

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { status: "error", message: "Email hoặc mật khẩu chưa đúng." };
  redirect(safeNextPath(formData.get("next")));
}

export async function signUpAction(_state: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return validationError(parsed.error);
  const supabase = await createSupabaseServerClient();
  if (!supabase) return notConfigured;

  const origin = (await headers()).get("origin");
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { display_name: parsed.data.name },
      emailRedirectTo: origin ? `${origin}/auth/callback?next=/tai-khoan` : undefined,
    },
  });
  if (error) return { status: "error", message: "Không thể tạo tài khoản. Email có thể đã được sử dụng." };
  return { status: "success", message: "Đã tạo tài khoản. Hãy kiểm tra email để xác nhận đăng nhập." };
}

export async function forgotPasswordAction(_state: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = forgotPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return validationError(parsed.error);
  const supabase = await createSupabaseServerClient();
  if (!supabase) return notConfigured;

  const origin = (await headers()).get("origin");
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: origin ? `${origin}/auth/callback?next=/dat-lai-mat-khau` : undefined,
  });
  return { status: "success", message: "Nếu email tồn tại, bạn sẽ nhận được liên kết đặt lại mật khẩu." };
}

export async function resetPasswordAction(_state: AuthActionState, formData: FormData): Promise<AuthActionState> {
  const parsed = resetPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return validationError(parsed.error);
  const supabase = await createSupabaseServerClient();
  if (!supabase) return notConfigured;

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { status: "error", message: "Liên kết đã hết hạn hoặc không hợp lệ." };
  return { status: "success", message: "Mật khẩu đã được cập nhật. Bạn có thể tiếp tục vào tài khoản." };
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}
