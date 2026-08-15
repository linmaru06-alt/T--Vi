# SPEC-001 — Supabase Auth và dữ liệu danh tính

## Mục tiêu

Biến luồng tài khoản Stitch từ giao diện tĩnh thành email/password authentication có session cookie SSR, đồng thời tạo nền dữ liệu riêng tư cho hồ sơ sinh.

## Phạm vi triển khai

- Đăng ký, đăng nhập, đăng xuất, quên mật khẩu và đặt lại mật khẩu.
- PKCE callback tại `/auth/callback`.
- Cookie refresh qua Next.js 16 `proxy.ts`.
- Trang `/tai-khoan` xác thực lại user ở server trước khi hiển thị.
- Migration cho `profiles`, `user_roles`, `birth_profiles`.
- RLS owner-only và negative authorization test.
- Chế độ an toàn khi chưa có Supabase credentials: giao diện vẫn chạy, mutation trả thông báo cấu hình rõ ràng.

## Acceptance criteria

1. Form dùng Server Actions và validation Zod phía server.
2. Đăng nhập thành công chuyển về `/tai-khoan` hoặc một đường dẫn nội bộ hợp lệ.
3. Redirect đầu vào không cho phép open redirect (`//...`).
4. Người chưa đăng nhập không mở được `/tai-khoan` khi Supabase đã cấu hình.
5. User không đọc, tạo, sửa hoặc xóa `birth_profiles` của user khác.
6. Service-role key không xuất hiện trong client bundle.
7. Giao diện desktop/mobile tiếp tục dùng design system Stitch hiện tại.

## Cấu hình cần có

Tạo `.env.local` từ `.env.example` và điền:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Trong Supabase Auth URL Configuration, thêm callback URL của local, preview và production theo mẫu:

```text
http://localhost:3000/auth/callback
https://<preview-domain>/auth/callback
https://<production-domain>/auth/callback
```

## Ngoài phạm vi SPEC này

- CRUD Birth Profile trong UI (SPEC-002/003 tiếp theo).
- Social login, MFA và phân quyền trang Admin.
- Tử Vi Engine và AI interpretation.
