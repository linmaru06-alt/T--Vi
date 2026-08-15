# Dữ liệu và quyết định cần bổ sung

Tài liệu này chuyển danh sách đầu vào của kế hoạch 8 tuần thành các cổng triển khai. Mục đích là tiếp tục xây phần kỹ thuật an toàn mà không tự suy đoán kiến thức Tử Vi hoặc quyết định kinh doanh.

## Đã đủ để triển khai ngay

- Tên sản phẩm: An Tâm Tử Vi AI.
- Stack: Next.js, TypeScript, Supabase, OpenAI qua adapter và Vercel.
- Phạm vi MVP và các hạng mục ngoài phạm vi đã được khóa trong roadmap.
- Hợp đồng giao diện cốt lõi đã tham chiếu từ Google Stitch cho desktop và mobile.
- Luồng tài khoản, Birth Profile và RLS nền tảng đã có thể tiếp tục triển khai.

## Cổng A — Trước khi kích hoạt Tử Vi Engine

Không được đưa Engine lên production cho đến khi có đủ:

1. Trường phái và lịch pháp chính thức.
2. Quy tắc chuyển lịch, tháng nhuận, Can Chi, an Mệnh/Thân/Cục, 12 cung, chính tinh, phụ tinh, vòng sao và Tứ Hóa.
3. Quy tắc múi giờ, giờ mùa hè, giờ sinh không chắc chắn và sinh ngoài Việt Nam.
4. Danh mục cung/sao có ID ổn định.
5. Tối thiểu 20 golden fixtures dùng dữ liệu giả hoặc được phép sử dụng.
6. Một người phụ trách chuyên môn ký xác nhận fixtures và xử lý nguồn mâu thuẫn.

Trạng thái: **đang chờ dữ liệu chuyên môn**. Giao diện lá số hiện chỉ dùng fixture minh họa và phải tiếp tục hiển thị nhãn “Engine chưa kích hoạt”.

## Cổng B — Trước khi kích hoạt AI/RAG

1. Tài liệu có nguồn, phiên bản và quyền sử dụng rõ ràng.
2. Giọng văn, độ dài, cách xưng hô và disclaimer chính thức.
3. Danh sách chủ đề được phép, hạn chế và phải từ chối.
4. Tối thiểu 50 ca AI eval tiếng Việt đã có tiêu chí đạt/rớt và người duyệt.
5. Model, embedding model, ngân sách tháng và hạn mức theo người dùng.

Trạng thái: **chưa kích hoạt AI thật**. UI không được gọi trực tiếp provider và AI không được tự tính vị trí cung/sao.

## Cổng C — Trước Content, Community và Expert

1. Category/topic, 10–20 bài viết ban đầu và quyền sử dụng ảnh/nội dung.
2. Nội quy cộng đồng, ngưỡng report, quy trình khiếu nại và người kiểm duyệt.
3. Quy tắc redaction mặc định khi chia sẻ lá số.
4. Hồ sơ chuyên gia, quy trình xác minh và vòng đời consultation request.

## Cổng D — Trước production

1. Domain và quyền truy cập GitHub, Supabase, Vercel, OpenAI, Sentry.
2. Privacy Policy, Terms, AI disclaimer, Community Rules và email hỗ trợ.
3. Admin/moderator chính thức, lịch trực và quyền quyết định go-live.
4. Ngân sách, rate limits, backup/restore, retention và rollback runbook.
5. Dữ liệu seed/test giả; tuyệt đối không dùng dữ liệu sinh thật trong kiểm thử.

## Quyết định tạm thời cho luồng Birth Profile

- Draft chỉ nằm trong `sessionStorage` đến bước xác nhận.
- Khi Supabase đã cấu hình, Server Action xác thực lại người dùng, kiểm tra dữ liệu bằng Zod rồi mới ghi database.
- Khi chưa cấu hình Supabase, localhost chạy preview và không tuyên bố đã lưu dữ liệu lên server.
- Dữ liệu riêng tư luôn phải có `owner_id`, RLS và negative authorization tests.
