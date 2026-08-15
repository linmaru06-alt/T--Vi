# Kiến trúc MVP An Tâm Tử Vi AI

## Nguyên tắc

- UI không gọi trực tiếp service-role API.
- `HoroscopeEngine` độc lập với Next.js, Supabase và OpenAI.
- AI chỉ được gọi qua `InterpretationService`.
- Mọi dữ liệu lá số riêng tư phải có `owner_id`, RLS và negative authorization test.
- Không hiển thị kết quả tính Tử Vi như dữ liệu thật cho đến khi engine có rule-set và golden fixtures được duyệt.

## Cấu trúc hiện tại

```text
src/
  app/             Next.js routes và metadata
  components/      UI dùng lại và các client workflow
  lib/
    types.ts       Domain contracts có version
    demo-data.ts   Fixture phục vụ giao diện, không phải kết quả chuyên môn
docs/
  architecture/    Quyết định và ranh giới kỹ thuật
```

## Các lớp sẽ bổ sung

```text
src/domain/        Entity, policy và use case thuần TypeScript
src/engine/        Calendar, palace/star rules, invariants và fixtures
src/services/      InterpretationService và knowledge retrieval
src/repositories/  Supabase repository adapters
supabase/           Migrations, seed và RLS tests
tests/              Unit, integration, E2E, security và AI eval
```
