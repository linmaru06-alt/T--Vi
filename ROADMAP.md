# Danh sách dữ liệu và thông tin cần cung cấp để hoàn thành website Tử Vi

Tài liệu này tổng hợp toàn bộ dữ liệu, tài liệu, tài khoản và quyết định chủ dự án cần tìm kiếm hoặc cung cấp để đội phát triển có thể hoàn thành website từ lúc thiết kế đến khi chạy production.

> **Lưu ý bảo mật:** Không ghi mật khẩu, API key, service-role key, access token hoặc mã khôi phục vào tài liệu này, GitHub hay đoạn chat. Khi cần, các giá trị bí mật phải được nhập trực tiếp vào `.env.local`, Vercel hoặc Supabase.

## 1. Thông tin cần chốt trước khi bắt đầu

### 1.1. Thông tin sản phẩm

Cần cung cấp:

- Tên chính thức của website.
- Tên miền dự kiến, ví dụ `tuvivietnam.vn`.
- Website phục vụ nhóm nào: người mới tìm hiểu Tử Vi, người đã có kiến thức, chuyên gia hay nhiều nhóm cùng lúc.
- Mục tiêu quan trọng nhất: lập lá số, luận giải AI, đọc kiến thức, tham gia cộng đồng hay tìm chuyên gia.
- Website miễn phí hoàn toàn hay dự kiến thu phí sau này.
- Khu vực phục vụ: Việt Nam hay quốc tế.
- Ngôn ngữ phiên bản đầu: chỉ tiếng Việt hay có thêm tiếng Anh.
- Độ tuổi tối thiểu của người dùng.
- Ngày dự kiến đưa website lên production.

### 1.2. Phạm vi MVP

Cần xác nhận chức năng nào bắt buộc có trong phiên bản đầu:

- Đăng ký và đăng nhập.
- Nhập thông tin sinh.
- Lập và lưu lá số.
- Xem và quản lý nhiều lá số.
- Luận giải bằng AI.
- Hỏi đáp AI theo từng lá số.
- Kho bài viết.
- Cộng đồng.
- Chia sẻ lá số đã ẩn thông tin.
- Danh sách chuyên gia.
- Gửi yêu cầu tư vấn.
- Trang quản trị.

Cần xác nhận các chức năng chưa làm trong MVP:

- Thanh toán.
- Đặt lịch phức tạp.
- Chat riêng.
- Ứng dụng điện thoại native.
- Thông báo thời gian thực.
- AI ghi nhớ lâu dài.

## 2. Thiết kế và nhận diện thương hiệu

### 2.1. Bộ nhận diện

Cần cung cấp hoặc chốt:

- Logo chính.
- Logo dùng trên nền sáng và nền tối.
- Icon vuông dùng làm favicon.
- Tên thương hiệu viết chính xác.
- Slogan.
- Màu thương hiệu.
- Font chữ mong muốn.
- Phong cách hình ảnh: cổ điển, huyền học, hiện đại, tối giản hoặc sang trọng.
- Cách xưng hô trên website: “bạn”, “quý khách”, “đương số” hoặc cách khác.

Định dạng logo nên cung cấp:

- SVG là tốt nhất.
- PNG nền trong suốt nếu không có SVG.
- File gốc có độ phân giải cao.

### 2.2. Thiết kế Google Stitch

Cần cung cấp:

- Link toàn bộ tám màn hình Google Stitch.
- Quyền truy cập để đội phát triển xem thiết kế.
- Bản desktop và mobile của từng màn hình.
- Tên và mục đích của mỗi màn hình.
- Luồng di chuyển giữa các màn hình.
- Những chi tiết bắt buộc phải giống thiết kế.
- Những chi tiết có thể điều chỉnh khi lập trình.
- Hiệu ứng hoặc chuyển động mong muốn.

Cần bổ sung các trạng thái nếu thiết kế chưa thể hiện:

- Đang tải.
- Chưa có dữ liệu.
- Nhập sai hoặc thiếu dữ liệu.
- Lỗi hệ thống.
- Thao tác thành công.
- Không có quyền truy cập.
- Menu và form trên màn hình nhỏ.

Danh sách tám màn hình cần được xác nhận. Ví dụ:

1. Trang chủ.
2. Form nhập thông tin sinh.
3. Trang xác nhận thông tin.
4. Trang lá số và luận giải AI.
5. Kho lá số.
6. Trang khám phá bài viết.
7. Cộng đồng.
8. Dashboard, trang chuyên gia hoặc trang quản trị.

## 3. Quy tắc lập lá số Tử Vi

Đây là nhóm dữ liệu quan trọng nhất. AI và lập trình viên không được tự đoán các quy tắc chuyên môn.

### 3.1. Trường phái và quy ước

Cần tìm và cung cấp:

- Trường phái Tử Vi được sử dụng.
- Lịch pháp được sử dụng.
- Cách chuyển Dương lịch sang Âm lịch.
- Cách xử lý tháng nhuận.
- Cách xác định Can Chi của năm, tháng, ngày và giờ.
- Cách xác định giờ Tý, Sửu, Dần và các giờ còn lại.
- Quy tắc an Mệnh và an Thân.
- Quy tắc xác định Cục.
- Quy tắc an 12 cung.
- Quy tắc an chính tinh.
- Quy tắc an phụ tinh.
- Quy tắc an vòng Tràng Sinh.
- Quy tắc an Lộc Tồn, Thái Tuế và các vòng sao khác.
- Quy tắc Tứ Hóa.
- Quy tắc đại hạn, tiểu hạn và lưu niên nếu MVP hỗ trợ.
- Cách xác định âm dương thuận nghịch.
- Khác biệt khi lập lá số theo giới tính.
- Cách xử lý giờ sinh không chắc chắn hoặc không biết giờ sinh.
- Cách xử lý người sinh ngoài Việt Nam.
- Cách xử lý múi giờ và giờ mùa hè.
- Cách xử lý ngày sinh gần thời điểm đổi ngày hoặc đổi tiết khí.

### 3.2. Danh mục sao

Với mỗi sao cần có:

- ID kỹ thuật duy nhất.
- Tên chính thức.
- Tên gọi khác nếu có.
- Loại sao: chính tinh, phụ tinh, sát tinh, cát tinh hoặc loại khác.
- Ngũ hành.
- Âm hoặc Dương.
- Cấp độ quan trọng.
- Quy tắc an sao.
- Ý nghĩa tổng quát.
- Ý nghĩa theo từng cung.
- Trạng thái Miếu, Vượng, Đắc, Bình, Hãm nếu áp dụng.
- Màu sắc hoặc ký hiệu dùng trên giao diện.

Nên chuẩn bị danh mục sao dưới dạng Excel hoặc CSV.

### 3.3. Danh mục 12 cung

Với từng cung cần có:

- ID kỹ thuật.
- Tên cung.
- Tên gọi khác nếu có.
- Ý nghĩa.
- Chủ đề luận giải.
- Thứ tự hiển thị.
- Biểu tượng nếu có.

### 3.4. Tài liệu nguồn

Cần cung cấp:

- Sách hoặc tài liệu được phép sử dụng.
- Tác giả.
- Nhà xuất bản.
- Năm xuất bản.
- Phiên bản.
- Số trang hoặc chương liên quan.
- Link nguồn nếu là tài liệu trực tuyến.
- Tình trạng bản quyền và quyền sử dụng.
- Nguồn nào được coi là nguồn chính.
- Nguồn nào chỉ dùng tham khảo.
- Cách giải quyết khi hai tài liệu có quy tắc khác nhau.

Không nên sử dụng nội dung không rõ nguồn hoặc tự động sao chép từ website khác.

### 3.5. Người xác nhận chuyên môn

Cần có ít nhất một người am hiểu Tử Vi để:

- Chọn trường phái.
- Xác nhận bộ quy tắc.
- Kiểm tra các lá số mẫu.
- Giải quyết trường hợp nguồn mâu thuẫn.
- Duyệt nội dung dùng cho AI.
- Xác nhận kết quả trước khi đưa lên production.

Cần cung cấp tên hoặc mã người phụ trách, vai trò, lịch review và cách liên hệ nội bộ. Không cần ghi dữ liệu cá nhân nhạy cảm.

## 4. Bộ lá số mẫu để kiểm tra Engine

Cần tối thiểu 20 lá số đã được chuyên gia xác nhận.

### 4.1. Dữ liệu đầu vào của mỗi lá số

- Mã lá số mẫu, không cần dùng tên thật.
- Ngày sinh Dương lịch.
- Ngày sinh Âm lịch đã xác nhận.
- Giờ và phút sinh.
- Can Chi giờ sinh.
- Giới tính.
- Nơi sinh.
- Múi giờ.
- Có áp dụng giờ mùa hè hay không.
- Độ chính xác của giờ sinh.
- Trường phái hoặc bộ quy tắc được sử dụng.

### 4.2. Kết quả mong đợi

- Mệnh.
- Thân.
- Cục.
- Can Chi.
- Vị trí đủ 12 cung.
- Các chính tinh trong từng cung.
- Các phụ tinh trong từng cung.
- Tứ Hóa.
- Tràng Sinh và các vòng sao được hỗ trợ.
- Đại hạn hoặc tiểu hạn nếu MVP có tính.
- Ảnh hoặc PDF lá số tham chiếu.
- Tên người đã xác nhận.
- Nguồn dùng để đối chiếu.
- Ngày xác nhận.

Không dùng dữ liệu sinh thật của người dùng để kiểm thử. Chỉ dùng dữ liệu giả lập hoặc dữ liệu đã được cho phép.

## 5. Dữ liệu người dùng và form nhập thông tin sinh

### 5.1. Thông tin tài khoản

Cần chốt:

- Họ tên có bắt buộc không.
- Tên hiển thị.
- Email.
- Ảnh đại diện.
- Giới thiệu ngắn.
- Tùy chọn nhận email.
- Tùy chọn quyền riêng tư.
- Có cho phép xóa tài khoản không.
- Có cho phép tải dữ liệu cá nhân xuống không.

### 5.2. Birth Profile

Cần chốt:

- Tên lá số.
- Quan hệ: bản thân, gia đình, bạn bè hoặc khác.
- Ngày sinh.
- Giờ sinh.
- Phút sinh.
- Có cho phép không biết giờ sinh không.
- Mức độ chắc chắn của giờ sinh.
- Giới tính dùng trong phép tính.
- Nơi sinh.
- Quốc gia.
- Tỉnh hoặc thành phố.
- Có cần lưu tọa độ không.
- Múi giờ được chọn tự động hay thủ công.
- Có lưu cả ngày Dương lịch và Âm lịch không.
- Một người dùng được tạo tối đa bao nhiêu lá số.
- Khi sửa thông tin sẽ ghi đè hay tạo phiên bản mới.

### 5.3. Quyền riêng tư và chia sẻ

Cần quyết định:

- Thông tin nào luôn là riêng tư.
- Thông tin nào có thể chia sẻ.
- Có cho phép chia sẻ công khai không.
- Khi chia sẻ, mặc định ẩn trường nào.
- Link chia sẻ có hết hạn không.
- Người dùng có thể thu hồi link không.
- Có cho phép Google lập chỉ mục trang chia sẻ không.

## 6. Nội dung luận giải AI

### 6.1. Giọng văn

Cần cung cấp hướng dẫn về cách AI trả lời:

- Trang trọng hay gần gũi.
- Xưng hô bằng “bạn”, “đương số” hoặc cách khác.
- Giải thích đơn giản hay dùng nhiều thuật ngữ.
- Độ dài mong muốn của mỗi câu trả lời.
- Có dùng emoji không.
- Có được đưa ra nhận định tiêu cực không.
- Những từ ngữ không được sử dụng.
- Nội dung disclaimer bắt buộc.

### 6.2. Cấu trúc câu trả lời

Cần chốt các phần muốn hiển thị:

- Tóm tắt.
- Điểm nổi bật.
- Sao và cách cục liên quan.
- Điểm thuận lợi.
- Điều cần lưu ý.
- Câu hỏi tự suy ngẫm.
- Nguồn tham khảo.
- Câu hỏi gợi ý tiếp theo.
- Tuyên bố miễn trừ trách nhiệm.

### 6.3. Phạm vi AI được phép trả lời

Cần lập danh sách:

- Chủ đề được phép: tính cách, quan hệ, công việc, gia đình, học tập và các chủ đề phù hợp khác.
- Chủ đề cần hạn chế.
- Chủ đề phải từ chối.

AI không được:

- Chẩn đoán bệnh.
- Khuyên người dùng ngừng điều trị.
- Khẳng định chắc chắn về tai nạn hoặc cái chết.
- Đưa ra quyết định đầu tư cụ thể.
- Tư vấn pháp lý như một chuyên gia pháp luật.
- Kích động mê tín hoặc gây sợ hãi.

### 6.4. Bộ câu hỏi đánh giá AI

Cần tối thiểu 50 trường hợp. Mỗi trường hợp gồm:

- Câu hỏi của người dùng.
- Lá số hoặc cung đang được xem.
- Các đoạn tài liệu AI được phép sử dụng.
- Các ý bắt buộc phải có.
- Các ý không được phép xuất hiện.
- Mức độ an toàn mong muốn.
- Nguồn đúng cần được trích dẫn.
- Kết quả đạt hoặc không đạt.
- Người duyệt.

## 7. Nội dung bài viết và kho kiến thức

### 7.1. Danh mục nội dung

Cần cung cấp category và topic, ví dụ:

- Kiến thức nhập môn.
- 12 cung.
- 14 chính tinh.
- Phụ tinh.
- Tứ Hóa.
- Cách đọc lá số.
- Tình cảm.
- Công danh.
- Tài bạch.
- Hỏi đáp thường gặp.

### 7.2. Bài viết ban đầu

Nên có tối thiểu 10–20 bài trước khi ra mắt. Mỗi bài cần:

- Tiêu đề.
- Đường dẫn URL mong muốn.
- Mô tả ngắn.
- Nội dung.
- Tác giả.
- Ảnh đại diện.
- Danh mục.
- Từ khóa.
- Ngày xuất bản.
- Nguồn tham khảo.
- Trạng thái bản quyền.
- Trạng thái bản nháp, chờ duyệt hoặc đã xuất bản.
- Tiêu đề SEO.
- Mô tả SEO.
- Ảnh dùng khi chia sẻ mạng xã hội.

### 7.3. Kho kiến thức cho AI

Với mỗi tài liệu đưa vào RAG cần có:

- Tên tài liệu.
- Tác giả.
- Phiên bản.
- Nguồn.
- Nội dung hoặc file.
- Quyền sử dụng.
- Chủ đề.
- Mức độ tin cậy.
- Người duyệt.
- Ngày duyệt.
- Có được dùng để AI trả lời hay chỉ tham khảo nội bộ.
- Ngày hết hiệu lực nếu có.

## 8. Cộng đồng

### 8.1. Quy tắc hoạt động

Cần chốt:

- Ai được đăng bài.
- Người chưa đăng nhập có được đọc bài không.
- Có duyệt bài trước khi đăng không.
- Người dùng được sửa hoặc xóa bài trong bao lâu.
- Có cho đăng ảnh không.
- Định dạng và dung lượng ảnh tối đa.
- Có cho đăng link bên ngoài không.
- Có cho đăng ẩn danh không.
- Các loại reaction.
- Có thông báo khi được bình luận không.
- Điều kiện khóa tài khoản.
- Thời gian lưu nội dung đã xóa.
- Nội dung bị report bao nhiêu lần thì tự động ẩn.

### 8.2. Các loại bài đăng

Cần định nghĩa:

- Thảo luận.
- Câu hỏi.
- Chia sẻ lá số.

Với bài chia sẻ lá số cần chốt:

- Trường nào mặc định bị ẩn.
- Người dùng có thể hiện lại trường nào.
- Có hiển thị tên thật không.
- Có hiển thị ngày, giờ và nơi sinh không.
- Có cho tải ảnh lá số xuống không.
- Snapshot có cập nhật khi lá số gốc thay đổi không.

Khuyến nghị snapshot phải tách biệt và không tự cập nhật theo lá số gốc.

### 8.3. Nội quy cộng đồng

Cần cung cấp:

- Nội dung bị cấm.
- Quy định chống xúc phạm và quấy rối.
- Quy định bảo vệ thông tin cá nhân.
- Quy định về nội dung y tế, tài chính và pháp lý.
- Quy định quảng cáo.
- Quy định chống spam.
- Quy trình cảnh cáo.
- Quy trình khóa tài khoản.
- Cách khiếu nại quyết định kiểm duyệt.

## 9. Chuyên gia và yêu cầu tư vấn

### 9.1. Hồ sơ chuyên gia

Cần xác định các trường:

- Họ tên.
- Ảnh đại diện.
- Giới thiệu.
- Kinh nghiệm.
- Trường phái.
- Chuyên môn.
- Chứng nhận hoặc bằng cấp nếu có.
- Khu vực hoạt động.
- Ngôn ngữ.
- Hình thức tư vấn.
- Link mạng xã hội.
- Bài viết đã xuất bản.
- Đóng góp trong cộng đồng.
- Trạng thái xác minh.
- Người và ngày xác minh.

### 9.2. Quy trình xác minh

Cần chốt:

- Ai có quyền duyệt chuyên gia.
- Cần giấy tờ gì.
- Thời gian duyệt.
- Khi nào thu hồi trạng thái xác minh.
- Website có chịu trách nhiệm về chất lượng tư vấn không.
- Có hiển thị cảnh báo cho người dùng không.

### 9.3. Form yêu cầu tư vấn

Cần chốt:

- Người dùng muốn hỏi về vấn đề gì.
- Chọn chuyên gia hay gửi yêu cầu chung.
- Có gửi kèm lá số không.
- Thông tin liên hệ nào được chia sẻ.
- Các trạng thái xử lý: mới, đã tiếp nhận, đã liên hệ, hoàn thành hoặc từ chối.
- Ai có quyền đọc yêu cầu.
- Dữ liệu được lưu bao lâu.

## 10. Tài khoản quản trị và phân quyền

Cần chốt vai trò và quyền của từng vai trò.

### Guest

- Xem được trang nào.
- Có xem được bài viết và cộng đồng không.

### User

- Quản lý dữ liệu cá nhân.
- Tạo và lưu lá số.
- Dùng AI.
- Đăng bài và bình luận.
- Report nội dung.

### Expert

- Có toàn bộ quyền của user không.
- Có quyền đăng bài chuyên môn không.
- Có xem yêu cầu tư vấn không.

### Moderator

- Ẩn bài.
- Xóa bình luận.
- Xử lý report.
- Khóa hoặc hạn chế người dùng.
- Được đọc những dữ liệu nào.

### Admin

- Quản lý user.
- Quản lý nội dung.
- Quản lý chuyên gia.
- Quản lý kho kiến thức AI.
- Quản lý report.
- Xem audit log.
- Thay đổi vai trò.

Cần cung cấp thêm:

- Email của tài khoản admin đầu tiên.
- Danh sách moderator lúc ra mắt.
- Ít nhất một người chịu trách nhiệm kiểm duyệt.
- Quy trình khôi phục khi tài khoản admin bị mất.

Không ghi hoặc gửi mật khẩu admin.

## 11. Văn bản pháp lý

Cần chuẩn bị hoặc thuê người có chuyên môn kiểm tra:

- Chính sách quyền riêng tư.
- Điều khoản sử dụng.
- Chính sách cookie.
- Tuyên bố miễn trừ trách nhiệm về Tử Vi.
- Tuyên bố miễn trừ trách nhiệm về AI.
- Nội quy cộng đồng.
- Chính sách xóa tài khoản.
- Chính sách lưu và xóa dữ liệu.
- Quy trình yêu cầu tải dữ liệu cá nhân.
- Thông tin pháp nhân hoặc cá nhân vận hành website.
- Địa chỉ liên hệ.
- Email hỗ trợ.
- Ngày hiệu lực của từng chính sách.

Cần quyết định:

- Có sử dụng cookie analytics không.
- Có cần banner xin đồng ý cookie không.
- Dữ liệu được lưu ở quốc gia nào.
- Dữ liệu người dùng được giữ trong bao lâu.
- Có phục vụ người dưới 16 hoặc 18 tuổi không.
- Có cho người dùng yêu cầu xóa toàn bộ dữ liệu không.

Các nội dung pháp lý nên được người có chuyên môn tại thị trường mục tiêu kiểm tra.

## 12. Tài khoản và dịch vụ kỹ thuật

### 12.1. GitHub

Cần có:

- Tài khoản GitHub.
- Organization hoặc tài khoản sở hữu repository.
- Tên repository.
- Quyết định repository private hay public.
- Danh sách người có quyền admin.
- Danh sách người được review và merge pull request.

Máy phát triển cần Git, Node.js, package manager và có thể cài GitHub CLI nếu muốn thao tác bằng lệnh `gh`.

### 12.2. Supabase

Cần có:

- Supabase Organization.
- Project development hoặc staging.
- Project production.
- Region đặt database.
- Gói miễn phí hoặc trả phí.
- Chính sách backup.
- Email template cho đăng ký và đặt lại mật khẩu.
- URL chuyển hướng sau đăng nhập.
- SMTP riêng nếu sử dụng.

Các giá trị như project URL, anon key, service-role key và database password chỉ được nhập vào môi trường phù hợp. Không lưu chúng trong tài liệu này.

### 12.3. OpenAI

Cần có:

- OpenAI Platform account.
- Project riêng cho website.
- API key được nhập an toàn vào môi trường.
- Hạn mức chi phí theo tháng.
- Mức chi phí tối đa cho mỗi người dùng.
- Model dùng cho luận giải.
- Model dùng cho embedding.
- Người chịu trách nhiệm theo dõi chi phí.

### 12.4. Vercel

Cần có:

- Vercel account hoặc team.
- Project production.
- Quyền truy cập GitHub repository.
- Domain.
- Biến môi trường cho preview và production.
- Người có quyền deploy và rollback.

### 12.5. Theo dõi lỗi và thống kê

Cần tạo:

- Sentry organization và project.
- Vercel Web Analytics hoặc công cụ analytics khác.
- Danh sách sự kiện cần đo, ví dụ đăng ký thành công, tạo lá số, xem AI, lưu bài viết, đăng bài và gửi yêu cầu tư vấn.
- Quy định không gửi ngày sinh, giờ sinh, prompt hoặc dữ liệu riêng tư vào analytics.

## 13. Email hệ thống

Cần cung cấp nội dung hoặc yêu cầu cho:

- Email xác nhận đăng ký.
- Email đặt lại mật khẩu.
- Email thay đổi địa chỉ email.
- Email chào mừng.
- Email xác nhận yêu cầu tư vấn.
- Email thông báo bài bị xử lý.
- Email thông báo tài khoản bị hạn chế.
- Email hỗ trợ.

Với mỗi email cần:

- Tên người gửi.
- Địa chỉ gửi.
- Tiêu đề.
- Nội dung.
- Logo.
- Link hỗ trợ.
- Văn phong.
- Bản tiếng Việt và tiếng Anh nếu có.

## 14. SEO và thông tin khi chia sẻ

Cần cung cấp:

- Tên website.
- Tiêu đề trang chủ.
- Mô tả trang chủ.
- Danh sách từ khóa mục tiêu.
- Ảnh Open Graph.
- Logo dùng cho structured data.
- URL mạng xã hội chính thức.
- Tên tác giả hoặc tổ chức.
- Các trang được Google lập chỉ mục.
- Các trang phải chặn: dashboard, lá số riêng tư, admin và cuộc trò chuyện AI.
- Nội dung trang Giới thiệu.
- Nội dung trang Liên hệ.
- Nội dung trang Câu hỏi thường gặp.

## 15. Dữ liệu mẫu cho phát triển và kiểm thử

Cần chuẩn bị dữ liệu giả, không dùng thông tin cá nhân thật:

- 5–10 tài khoản user.
- 2–3 tài khoản expert.
- 2 moderator.
- 1 admin.
- 20 lá số chuẩn.
- 20–30 Birth Profile giả.
- 10–20 bài viết.
- 30–50 bài cộng đồng.
- Bình luận và reaction mẫu.
- 10 yêu cầu tư vấn mẫu.
- Các report mẫu.
- Các trường hợp nội dung vi phạm.
- 50 câu hỏi đánh giá AI.
- Ảnh upload hợp lệ và không hợp lệ.
- Dữ liệu dùng để kiểm tra XSS và phân quyền.

## 16. Quyết định vận hành trước khi ra mắt

Cần chỉ định:

- Ai duyệt thay đổi về Tử Vi.
- Ai duyệt bài viết.
- Ai quản lý kho kiến thức AI.
- Ai làm admin.
- Ai xử lý report.
- Ai theo dõi Sentry.
- Ai theo dõi chi phí OpenAI.
- Ai chịu trách nhiệm backup.
- Ai có quyền quyết định go-live hoặc hoãn.
- Kênh liên hệ khi production gặp lỗi.
- Thời gian phản hồi với lỗi nghiêm trọng.
- Cách thông báo cho người dùng khi hệ thống gặp sự cố.

Cần chốt thêm:

- Ngân sách Vercel.
- Ngân sách Supabase.
- Ngân sách OpenAI.
- Ngân sách lưu trữ.
- Số người dùng dự kiến trong tháng đầu.
- Số lượt lập lá số mỗi ngày.
- Số lượt hỏi AI mỗi người mỗi ngày.
- Dung lượng upload tối đa.
- Thời gian giữ log.
- Lịch backup.
- Thời gian bảo trì.

## 17. Thứ tự cung cấp thông tin

### Giai đoạn 1 — Cần ngay để bắt đầu

1. Tên website và mô tả sản phẩm.
2. Danh sách chức năng MVP đã chốt.
3. Link tám màn hình Google Stitch.
4. Logo, màu sắc và font chữ.
5. Trường phái và bộ quy tắc Tử Vi.
6. Cấu trúc dữ liệu nhập ngày, giờ và nơi sinh.
7. Năm lá số mẫu đầu tiên.
8. Danh sách vai trò và quyền.
9. GitHub repository.
10. Quyết định về tên miền và môi trường triển khai.

### Giai đoạn 2 — Cần trước khi làm Engine và AI

1. Toàn bộ quy tắc an cung và an sao.
2. Danh mục cung và sao.
3. Đủ 20 lá số chuẩn.
4. Tài liệu có nguồn và quyền sử dụng rõ ràng.
5. Người xác nhận chuyên môn.
6. Giọng văn AI.
7. Phạm vi AI được phép trả lời.
8. Bộ 50 câu hỏi đánh giá AI.

### Giai đoạn 3 — Cần trước khi làm Content và Community

1. Category và topic.
2. Bài viết khởi đầu.
3. Nội quy cộng đồng.
4. Quy tắc kiểm duyệt.
5. Quy tắc chia sẻ và ẩn thông tin lá số.
6. Danh sách chuyên gia.
7. Quy trình xác minh chuyên gia.
8. Form yêu cầu tư vấn.

### Giai đoạn 4 — Cần trước khi production

1. Domain.
2. Tài khoản Supabase, OpenAI, Vercel và Sentry.
3. Chính sách quyền riêng tư.
4. Điều khoản sử dụng.
5. AI disclaimer.
6. Community rules.
7. Email hỗ trợ.
8. Admin và moderator chính thức.
9. Ngân sách và hạn mức dịch vụ.
10. Quy trình backup, xử lý lỗi và rollback.

## 18. Mẫu thông tin chủ dự án điền

```text
1. Tên website:
2. Slogan:
3. Mô tả website trong 2–3 câu:
4. Người dùng chính:
5. Ngôn ngữ:
6. Tên miền dự kiến:
7. Ngày muốn ra mắt:

8. Chức năng bắt buộc:
9. Chức năng chưa làm:
10. Website miễn phí hay có kế hoạch thu phí:

11. Link Google Stitch:
12. Danh sách tám màn hình:
13. Logo:
14. Màu thương hiệu:
15. Font chữ:
16. Phong cách mong muốn:

17. Trường phái Tử Vi:
18. Tài liệu nguồn:
19. Người xác nhận chuyên môn:
20. Có sẵn bao nhiêu lá số chuẩn:

21. Cách AI xưng hô:
22. Độ dài câu trả lời:
23. Chủ đề AI không được trả lời:

24. Ai là admin:
25. Ai là moderator:
26. Email hỗ trợ:

27. GitHub đã tạo chưa:
28. Supabase đã tạo chưa:
29. OpenAI Platform đã có chưa:
30. Vercel đã tạo chưa:
31. Sentry đã tạo chưa:

32. Ngân sách dịch vụ mỗi tháng:
33. Số người dùng dự kiến tháng đầu:
34. Các yêu cầu khác:
```

## 19. Ưu tiên quan trọng nhất

Các dữ liệu cần ưu tiên chuẩn bị trước là:

1. Thiết kế Google Stitch và quyền truy cập.
2. Bộ quy tắc Tử Vi đã được xác nhận.
3. Tài liệu nguồn rõ ràng và có quyền sử dụng.
4. Người xác nhận chuyên môn.
5. Bộ lá số chuẩn.
6. Danh sách vai trò và quyền.
7. Phân loại dữ liệu riêng tư.

Tài khoản dịch vụ, nội dung cộng đồng và văn bản pháp lý có thể hoàn thiện theo từng giai đoạn, nhưng phải có đầy đủ trước khi website được đưa lên production.
