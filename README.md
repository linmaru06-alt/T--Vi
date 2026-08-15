# An Tâm Tử Vi AI

Frontend MVP responsive được dựng từ thiết kế Google Stitch đã chốt. Ứng dụng đang dùng dữ liệu minh họa cho phần lá số; chưa tính hoặc luận giải Tử Vi thật.

## Chạy dự án

Yêu cầu Node.js 20.9 trở lên và pnpm.

```bash
pnpm install
pnpm dev
```

Mở `http://localhost:3000`.

## Kiểm tra chất lượng

```bash
pnpm typecheck
pnpm lint
pnpm test:unit
pnpm test:e2e
pnpm build
```

Chạy toàn bộ quality gate không gồm E2E:

```bash
pnpm check
```

## Các trang hiện có

- `/` — Trang chủ và form nhập thông tin sinh.
- `/xac-nhan` — Xác nhận dữ liệu trước khi lập lá số.
- `/la-so` — Không gian lá số và panel AI minh họa.
- `/la-so-cua-toi` — Kho lá số.
- `/kham-pha` — Kho bài viết.
- `/cong-dong` — Feed cộng đồng.
- `/chuyen-gia` — Danh sách chuyên gia.
- `/tai-khoan` — Dashboard người dùng.
- `/dang-nhap`, `/dang-ky` — Authentication UI.
- `/dev/ui-states` — catalog trạng thái giao diện dùng cho QA, có `noindex`.

## Ranh giới an toàn

- Fixture trong `src/lib/demo-data.ts` chỉ phục vụ giao diện.
- Không được coi vị trí cung/sao hiện tại là kết quả chuyên môn.
- Chỉ triển khai Engine sau khi có rule-set và golden fixtures được người phụ trách Tử Vi duyệt.
- Không commit `.env.local`, API key hoặc dữ liệu ngày giờ sinh thật.

Xem thêm [kiến trúc](docs/architecture/README.md), [audit và kế hoạch web động](docs/roadmap/dynamic-web-implementation-plan.md), cùng [tóm tắt kế hoạch 8 tuần](docs/roadmap/8-week-production-plan.md).
