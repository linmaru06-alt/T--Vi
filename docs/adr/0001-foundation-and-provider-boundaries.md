# ADR-0001 — Nền tảng và ranh giới provider

**Trạng thái:** Accepted  
**Ngày:** 15/08/2026

## Bối cảnh

An Tâm Tử Vi AI cần chuyển từ frontend prototype sang web động mà không buộc UI, Tử Vi Engine và AI vào cùng một framework hoặc nhà cung cấp.

## Quyết định

- Dùng Next.js App Router + TypeScript strict cho web.
- Dùng Supabase cho PostgreSQL, Auth, Storage, RLS và pgvector.
- Dùng OpenAI v1 sau `InterpretationService`; UI và domain không import SDK OpenAI.
- `HoroscopeEngine` là TypeScript thuần, deterministic và không import Next.js/Supabase/OpenAI.
- Google Stitch `FINAL HANDOFF` là visual contract; design token nằm tại `src/styles/tokens.css`.
- Dùng Vitest cho unit test, Playwright cho E2E desktop/mobile và GitHub Actions cho quality gate.
- Dùng webpack mode của Next.js trong baseline để local install có thể đặt virtual store ngoài thư mục OneDrive; có thể quay lại Turbopack khi workspace không còn symlink dependency ra ngoài project root.

## Hệ quả

- Có thêm repository/provider adapter, nhưng dễ test và thay provider.
- Mọi schema change phải kèm migration, RLS và negative authorization tests.
- Fixture hiện tại không được dùng như kết quả Tử Vi production.
