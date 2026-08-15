# SPEC-004 — Birth Profile validation và RLS CRUD

## Mục tiêu

Tạo lớp nghiệp vụ động cho thông tin sinh mà không phụ thuộc vào bố cục giao diện. Giao diện Stitch mới có thể gọi cùng Server Actions sau khi được đồng bộ.

## Đã triển khai

- Schema Zod dùng chung cho `BirthInput` phiên bản 1.
- Chuẩn hóa tên, nơi sinh, giờ sinh không chắc chắn và timezone IANA.
- Repository Supabase cho create, list và delete.
- Mọi operation xác thực user phía server và luôn kèm `owner_id`.
- RLS trong migration tiếp tục là lớp bảo vệ bắt buộc phía database.
- Bổ sung `calendar_type` và quan hệ `other` vào database contract.

## Acceptance criteria

1. Input không hợp lệ không được gửi tới database.
2. `timeAccuracy=unknown` luôn lưu `birth_time=null`.
3. Client không được cung cấp hoặc thay đổi `owner_id`.
4. List/delete luôn giới hạn theo authenticated user, ngoài RLS.
5. AI không tham gia validation hoặc tính toán lịch.
6. Lớp nghiệp vụ không chứa CSS hay giả định bố cục của giao diện cũ.

## Bước tích hợp giao diện

Sau khi đọc được bản Stitch mới:

1. Map đúng field/component mới vào `createBirthProfileAction`.
2. Dùng UI state mới cho pending, validation và success.
3. Chuyển `profileId` sang màn hình xác nhận.
4. Query `listMyBirthProfiles` tại Kho lá số.
