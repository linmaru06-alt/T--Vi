# SPEC-000 — Foundation, Stitch design contract và CI

## Mục tiêu

Chuẩn hóa prototype thành baseline có thể phát triển theo PR nhỏ, tái lập được, kiểm tra tự động và giữ đúng giao diện Google Stitch trên desktop/mobile.

## Trong phạm vi

- Ghim dependency versions và lockfile.
- Design tokens Stitch và font assets cục bộ.
- UI States catalog.
- Unit test, E2E desktop/mobile và screenshot evidence.
- GitHub Actions quality gate và Dependabot.
- ADR về kiến trúc/provider boundaries.
- `.env.example`, README và roadmap links.

## Ngoài phạm vi

- Supabase project, Auth, migrations và RLS — `SPEC-001/002`.
- Tử Vi Engine thật.
- OpenAI/RAG.
- Vercel project/domain thật khi chưa có tài khoản hoặc remote.

## Stitch acceptance

- Primary `#B52619`, Secondary `#1B1C1A`, Tertiary `#FAF9F5`, Neutral `#444748`.
- Heading Playfair Display; body/label Inter.
- Desktop navigation và mobile navigation đúng canonical contract.
- Catalog có loading, empty, error, success, disabled và validation error.
- E2E chạy viewport desktop 1440px và Pixel 5 mobile.

## Acceptance criteria

- `pnpm install --frozen-lockfile` tái lập được.
- `pnpm typecheck`, `pnpm lint`, `pnpm test:unit`, `pnpm build` đều xanh.
- Core E2E đi được Trang chủ → Xác nhận → Lá số trên desktop/mobile.
- CI chạy toàn bộ gate trên push/PR và lưu Playwright evidence 14 ngày.
- Không commit secret, `.env.local`, birth data thật hoặc test artifact.

## Trạng thái thực thi

- [x] Dependency versions và pnpm lockfile.
- [x] Stitch token contract.
- [x] Font Inter/Playfair được đóng gói cục bộ.
- [x] Unit/E2E configuration và tests.
- [x] UI States catalog tại `/dev/ui-states` với `noindex`.
- [x] GitHub Actions và Dependabot config.
- [x] ADR-0001.
- [ ] Initial Git commit và GitHub remote — chờ xác nhận repository/remote.
- [ ] Vercel preview — chờ kết nối GitHub/Vercel project.
