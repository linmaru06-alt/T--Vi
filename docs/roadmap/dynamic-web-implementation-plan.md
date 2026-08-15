# Audit và kế hoạch triển khai web động — An Tâm Tử Vi AI

**Ngày audit:** 15/08/2026  
**Phạm vi:** mã nguồn hiện tại, dự án Google Stitch `9023403005193628219`, kiến trúc web động và kế hoạch public MVP.  
**Nguồn giao diện:** các frame có hậu tố `FINAL HANDOFF` trên Google Stitch là design contract; bản mobile và web phải được nghiệm thu độc lập.

## 1. Kết luận điều hành

Mã nguồn hiện tại là một frontend prototype chạy được, có TypeScript strict, responsive CSS, 10 nhóm trang, luồng nhập thông tin sinh → xác nhận → lá số minh họa và production build thành công. Tuy nhiên, ứng dụng chưa phải web động: chưa có database, Auth thật, API/server actions, RLS, Tử Vi Engine, OpenAI/RAG, CMS, moderation, upload, observability hoặc test tự động.

Google Stitch hiện có:

- 62 frame trên canvas.
- 43 lần xuất hiện của frame `FINAL HANDOFF`.
- 36 tên `FINAL HANDOFF` duy nhất, tương ứng 18 nhóm màn hình × Web/Mobile.
- 6 tên bị trùng, tạo 7 bản dư. Việc trùng frame là vấn đề tổ chức canvas, không chặn lập trình nếu đội dùng danh sách canonical trong tài liệu này.

Kết luận: giữ frontend hiện có làm shell, không viết lại toàn bộ. Triển khai theo vertical slice, thay fixture/localStorage bằng repository và service thật từng luồng, đồng thời bổ sung 8 nhóm màn hình còn thiếu theo Stitch.

## 2. Audit mã nguồn hiện tại

### 2.1. Phần đã đạt

- Next.js App Router, React, TypeScript strict và pnpm lockfile.
- Metadata theo từng route, loading, error và not-found UI.
- Responsive shell gồm desktop header và mobile bottom navigation.
- Form nhập đủ: tên lá số, quan hệ, ngày sinh, loại lịch, giờ sinh, độ chính xác, giới tính, nơi sinh và múi giờ.
- Luồng giao diện cốt lõi:

```text
Trang chủ
→ Xác nhận thông tin
→ Lá số & Luận giải AI minh họa
→ Kho lá số
```

- Các domain contract ban đầu: `BirthInput`, `HoroscopeChart`, `ChartPalace`, `ChartStar`, `HoroscopeEngine`, `InterpretationRequest`, `InterpretationResponse`, `InterpretationService`.
- Build production, TypeScript và ESLint đã chạy thành công trước audit.
- UI không giả vờ rằng fixture là kết quả chuyên môn; màn hình ghi rõ Engine chưa kích hoạt.

### 2.2. Khoảng trống bắt buộc trước khi gọi là web động

| Nhóm | Hiện trạng | Mức ưu tiên |
|---|---|---|
| Git/CI | Repository chưa có commit đầu tiên, chưa có remote và CI | P0 |
| Supabase | Chưa có project config, migration, seed hoặc generated DB types | P0 |
| Auth | Đăng nhập/đăng ký chỉ là UI, chưa có session cookie hoặc protected route | P0 |
| Dữ liệu riêng tư | Birth Profile và chart dùng `sessionStorage`/`localStorage`, chưa có RLS | P0 |
| Engine | 12 cung/sao là fixture, chưa có rule-set deterministic hay golden fixtures | P0 |
| AI | Chưa có OpenAI adapter, RAG, structured output, rate limit hoặc eval | P1 |
| Content | Bài viết là mảng tĩnh, chưa có CMS, slug, tìm kiếm hoặc save | P1 |
| Community | Post tĩnh; chưa có CRUD, comment, reaction, report, moderation | P1 |
| Expert | Danh sách tĩnh; chưa có hồ sơ động hoặc consultation request | P1 |
| Admin | Chưa có route, RBAC, audit log hoặc moderation queue | P1 |
| Chia sẻ | Chưa có redacted snapshot và kiểm tra rò dữ liệu | P0 trước khi public |
| Testing | Chưa có unit, integration, RLS, E2E, security, AI eval hay visual regression | P0 |
| Vận hành | Chưa có Vercel environments, Sentry, analytics, backup/restore | P1 |

### 2.3. Nợ kỹ thuật cần sửa sớm

- `package.json` đang dùng một số dependency `latest`; sau baseline commit phải ghim phiên bản chính xác và dùng lockfile làm nguồn tái lập.
- `globals.css` và một số page component đang nén trên ít dòng, khó review; tách design tokens, primitives và feature styles.
- Nhiều nút hiện chưa có hành động hoặc trạng thái disabled/loading thật.
- Navigation chưa xác định active route.
- Chưa có validation schema dùng chung giữa client/server.
- Chưa có feature boundary; component, domain contract và fixture đang đặt chung ở tầng `src/lib`.
- Không dùng dữ liệu ngày giờ sinh thật trong fixture, log, analytics hoặc screenshot test.

## 3. Design contract từ Google Stitch

### 3.1. Danh sách canonical 18 nhóm màn hình

Mỗi nhóm dưới đây có một bản Web và một bản Mobile `FINAL HANDOFF`:

1. Trang chủ.
2. Xác nhận thông tin.
3. Lá số của tôi.
4. Lá số & Luận giải AI.
5. Khám phá bài viết.
6. Chi tiết bài viết.
7. Cộng đồng.
8. Chi tiết bài cộng đồng.
9. Chuyên gia.
10. Hồ sơ chuyên gia.
11. Yêu cầu tư vấn.
12. Dashboard người dùng.
13. Chia sẻ lá số an toàn.
14. Đăng nhập.
15. Đăng ký.
16. Quên mật khẩu.
17. Admin Dashboard.
18. UI STATES.

### 3.2. Mức bao phủ hiện tại

| Stitch screen | Route web động dự kiến | Hiện trạng |
|---|---|---|
| Trang chủ | `/` | Có shell, cần submit server và trạng thái thật |
| Xác nhận thông tin | `/xac-nhan` | Có shell, cần draft an toàn và mutation thật |
| Lá số của tôi | `/la-so-cua-toi` | Có shell, cần query/filter/sort/CRUD |
| Lá số & AI | `/la-so/[chartId]` | Hiện là `/la-so` fixture; cần route động |
| Khám phá | `/kham-pha` | Có shell, cần database search và pagination |
| Chi tiết bài viết | `/kham-pha/[slug]` | Thiếu |
| Cộng đồng | `/cong-dong` | Có shell, cần feed và composer thật |
| Chi tiết cộng đồng | `/cong-dong/[postId]` | Thiếu |
| Chuyên gia | `/chuyen-gia` | Có shell, cần filter/query thật |
| Hồ sơ chuyên gia | `/chuyen-gia/[expertId]` | Thiếu |
| Yêu cầu tư vấn | `/chuyen-gia/[expertId]/yeu-cau` | Thiếu |
| Dashboard người dùng | `/tai-khoan` | Có shell, cần aggregate dữ liệu thật |
| Chia sẻ an toàn | `/la-so/[chartId]/chia-se` | Thiếu |
| Đăng nhập | `/dang-nhap` | Có UI, chưa Auth |
| Đăng ký | `/dang-ky` | Có UI, chưa Auth |
| Quên mật khẩu | `/quen-mat-khau` | Thiếu |
| Admin Dashboard | `/admin` | Thiếu |
| UI STATES | Storybook hoặc `/dev/ui-states` chỉ ở development | Có state rời rạc, chưa có catalog/visual tests |

### 3.3. Quy tắc đồng bộ Stitch → code

- Dùng màu Stitch làm token: Primary `#B52619`, Secondary `#1B1C1A`, Tertiary `#FAF9F5`, Neutral `#444748`.
- Heading dùng Playfair Display; body/label dùng Inter. Font phải self-host hoặc dùng `next/font`, không phụ thuộc tải font không kiểm soát lúc runtime.
- Web navigation canonical: Trang chủ / Lá số của tôi / Khám phá / Cộng đồng / Chuyên gia / Tài khoản.
- Mobile user navigation: Trang chủ / Lá số / Cố vấn AI / Cá nhân.
- Mobile Admin: Tổng quan / Người dùng / Nội dung / Báo cáo / Cài đặt.
- Auth v1 chỉ email/password, không Google/Apple/social login.
- Không thêm Premium, payment, subscription hoặc revenue vào MVP.
- Trạng thái loading, empty, error, success, disabled và validation error phải bám hai frame `UI STATES`.
- Mọi PR giao diện phải có screenshot 1440px và 390px, đối chiếu frame canonical tương ứng.

## 4. Kiến trúc web động đề xuất

### 4.1. Luồng tổng thể

```text
Next.js Server Components / Client Components
        │
        ├── Server Actions hoặc Route Handlers
        │       │
        │       ├── Domain use cases + validation
        │       ├── Repository interfaces
        │       └── Provider interfaces
        │
        ├── Supabase Auth cookie session
        ├── PostgreSQL + RLS + Storage + pgvector
        ├── Deterministic HoroscopeEngine
        └── InterpretationService → OpenAI Responses API
```

### 4.2. Cấu trúc thư mục mục tiêu

```text
src/
  app/
    (public)/
    (auth)/
    (member)/
    admin/
    api/
  components/
    ui/                 # primitives bám design tokens Stitch
    layout/
    states/
  features/
    auth/
    birth-profile/
    charts/
    interpretation/
    articles/
    community/
    experts/
    sharing/
    admin/
  domain/
    contracts/
    policies/
  engine/
    calendar/
    rules/
    fixtures/
    invariants/
  infrastructure/
    supabase/
    openai/
    repositories/
  lib/
    env.ts
    validation/
supabase/
  migrations/
  seed.sql
  tests/
tests/
  unit/
  integration/
  e2e/
  security/
  ai-evals/
```

### 4.3. Authentication và session

- Dùng Supabase Auth email/password.
- Session của Next.js SSR nằm trong cookie qua `@supabase/ssr`; tách browser client và server client.
- Protected page phải xác minh claims/user ở server, không tin role hoặc user ID gửi từ client.
- Chỉ dùng publishable key ở browser. Secret/service-role chỉ tồn tại trong server-only module và không dùng cho request thông thường của người dùng.
- Các trang account/chart/admin phải dynamic và không được cache lẫn dữ liệu giữa người dùng.

### 4.4. Database v1

| Domain | Tables chính |
|---|---|
| Identity | `profiles`, `user_roles` |
| Birth/chart | `birth_profiles`, `horoscope_charts`, `chart_versions` |
| AI | `ai_conversations`, `ai_messages`, `ai_usage_events` |
| Knowledge | `knowledge_sources`, `knowledge_chunks` |
| Content | `article_categories`, `articles`, `article_saves` |
| Community | `community_posts`, `comments`, `reactions`, `post_saves` |
| Sharing | `shared_chart_snapshots` |
| Moderation | `reports`, `moderation_actions` |
| Expert | `expert_profiles`, `consultation_requests` |
| Operations | `audit_logs` |

Quy tắc bắt buộc:

- Bảng riêng tư có `owner_id`, `created_at`, `updated_at` và RLS.
- Chart lưu `input_snapshot`, `chart_json`, `schema_version`, `engine_version` và provenance.
- Snapshot chia sẻ là bản redacted độc lập; không join ngược sang dữ liệu riêng tư ở public API.
- Admin mutation ghi audit log; role check tại database/server, không chỉ ở UI.
- Migration nào cũng có RLS, negative test và rollback note.

### 4.5. Tử Vi Engine

- Engine là package TypeScript thuần, không import Next.js, Supabase hoặc OpenAI.
- Pipeline: validate → normalize timezone/calendar → palace placement → star placement → invariant validation → versioned JSON.
- Không dùng random, AI hoặc thời gian hiện tại trong calculation.
- Không thay fixture giao diện bằng “công thức tạm”. Chỉ kích hoạt Engine khi có rule-set và ít nhất 20 golden fixtures được người phụ trách chuyên môn duyệt.
- Giờ sinh không chắc chắn phải tạo warning, không âm thầm giả định là chính xác.

### 4.6. AI và RAG

- UI chỉ gọi `InterpretationService`; SDK OpenAI nằm trong server-only provider adapter.
- Dùng Responses API và Structured Outputs để ép response theo `InterpretationResponse` versioned.
- Knowledge ingestion lưu nguồn, phiên bản, quyền sử dụng và trạng thái duyệt.
- Retrieval dùng pgvector kèm RLS/permission filter; Community không tự động trở thành knowledge source.
- Request chỉ gửi context tối thiểu: chart data cần thiết, palace/topic đang chọn và knowledge passages.
- Có rate limit, timeout, retry giới hạn, token/cost logging không chứa raw birth data hoặc raw prompt nhạy cảm.
- Response luôn có disclaimer; chặn chẩn đoán y tế, quyết định đầu tư/pháp lý và khẳng định gây sợ hãi.

## 5. Kế hoạch triển khai 8 tuần

### Tuần 1 — Baseline, design system và CI

Mục tiêu: biến prototype thành repository có thể cộng tác và kiểm soát chất lượng.

- Tạo initial commit, remote GitHub, nhánh `main` và branch protection.
- Ghim dependency versions; thêm Renovate/Dependabot nếu cần.
- Tách token/component từ Stitch; tích hợp Playfair Display và Inter đúng thiết kế.
- Cài Vitest, Testing Library và Playwright.
- CI: install frozen lockfile → typecheck → lint → unit → build → E2E smoke.
- Vercel preview cho mỗi PR; tách Development/Preview/Production env.
- Tạo UI state catalog và visual regression 1440/768/390.

Gate: CI xanh, preview chạy, 18 nhóm Stitch có route/status owner trong screen matrix.

### Tuần 2 — Supabase schema, Auth và Profile

- Khởi tạo Supabase local, development và production.
- Viết migration cho `profiles`, `user_roles`, `birth_profiles` và audit base.
- Tích hợp Supabase SSR cookie session.
- Đăng ký, đăng nhập, đăng xuất, quên/đặt lại mật khẩu.
- Protected layouts cho member/admin.
- RLS owner-only và negative tests giữa hai user.
- Thay account UI tĩnh bằng profile thật.

Gate: user A không thể đọc/sửa dữ liệu user B; role client giả không mở được `/admin`.

### Tuần 3 — Birth Profile động và luồng xác nhận

- Dùng validation schema chung client/server.
- Form bám chính xác Stitch web/mobile và các UI states.
- Birth draft chỉ giữ ngắn hạn; submit tạo `birth_profiles` qua server use case.
- Kiểm tra ngày, giờ, loại lịch, timezone, nơi sinh và time accuracy.
- Kho lá số query thật, hỗ trợ tìm kiếm, lọc, sort, edit, delete confirmation.
- E2E: đăng ký → nhập → xác nhận → lưu riêng tư.

Gate: bỏ `sessionStorage`/`localStorage` khỏi dữ liệu nghiệp vụ; các mutation có ownership check.

### Tuần 4 — Tử Vi Engine và chart workspace

- Khóa `BirthInput v1` và `HoroscopeChart v1`.
- Cài pipeline deterministic và invariant checks theo rule-set đã duyệt.
- Thêm 20 golden fixtures, edge cases timezone/tháng nhuận/giờ không chắc chắn.
- Route động `/la-so/[chartId]` đọc chart theo owner.
- Lưu input snapshot, chart JSON, schema/engine version.
- Hoàn thiện tương tác chart theo Stitch: cung được chọn, AI panel, mobile pan/zoom/bottom sheet.

Gate: cùng input/version luôn cùng output; E2E không mở được chart khác bằng đổi ID.

### Tuần 5 — Content và Expert động

- Migration/content repository cho category, article, save và full-text search.
- Hoàn thiện `/kham-pha/[slug]` theo Stitch.
- Expert directory, filter, `/chuyen-gia/[expertId]` và verification badge.
- Consultation request, trạng thái và admin view; không payment/booking/private chat.
- Seed nội dung placeholder an toàn, không tự viết luận giải Tử Vi như nguồn thật.

Gate: publish/draft visibility đúng role; consultation request chỉ user liên quan và admin đọc được.

### Tuần 6 — Community và chia sẻ riêng tư

- CRUD post/comment/reaction/save/report với pagination.
- Hoàn thiện `/cong-dong/[postId]` theo Stitch.
- Redaction policy và `/la-so/[chartId]/chia-se` có preview bắt buộc.
- Snapshot tách biệt với chart gốc; ẩn mặc định tên, ngày, giờ và nơi sinh.
- Upload validation, XSS sanitization, spam rate limit và moderation queue.

Gate: dữ liệu đã ẩn không xuất hiện trong HTML, API, metadata hoặc Open Graph; bài hidden không còn trên public feed.

### Tuần 7 — AI/RAG, Dashboard và Admin

- Knowledge ingestion, chunking, embeddings, pgvector và permission-aware retrieval.
- `InterpretationService` + OpenAI provider adapter + structured output.
- Contextual chat theo chart/palace; cost/rate/timeout controls.
- Dashboard người dùng lấy aggregate thật.
- Admin Dashboard: user, content, report, expert, knowledge và audit log.
- AI eval tối thiểu 50 trường hợp tiếng Việt.

Gate: AI không tính lại cung/sao, không rò chart khác, 100% response có disclaimer, grounding/context fidelity đạt tối thiểu 90%.

### Tuần 8 — Hardening, UAT và production

- Chạy unit, integration, E2E, RLS, security, visual regression và AI eval.
- Test IDOR, privilege escalation, prompt injection, XSS, upload abuse và secret leakage.
- Accessibility audit, Core Web Vitals và mobile interaction audit.
- Sentry với data scrubbing; analytics không ghi birth data/prompt.
- Backup/restore drill, migration rollback và production runbook.
- UAT guest/user/expert/moderator/admin bằng dữ liệu giả.
- Soft launch 24 giờ; public launch khi go-live gate đạt.

Gate: CI xanh, không P0/P1, RLS negative tests pass, backup restore thành công, privacy/AI eval không có lỗi nghiêm trọng.

## 6. Chiến lược kiểm thử

| Lớp | Nội dung |
|---|---|
| Unit | validation, normalization, policies, redaction, safety, Engine rules |
| Golden | tối thiểu 20 lá số đã xác nhận |
| Integration | Supabase repositories, RLS, Storage, provider adapters |
| E2E | Auth, Birth Profile, chart, AI, content, community, share, expert, admin |
| Security | IDOR, missing RLS, privilege escalation, XSS, prompt injection, leakage |
| AI eval | grounding, citation, unsupported claim, privacy, safety, tiếng Việt |
| Visual | tất cả Stitch screen ở 1440px, 768px và 390px |
| Accessibility | keyboard, focus, labels, contrast, reduced motion, 44px touch targets |

## 7. Backlog khởi động — thứ tự thực hiện

1. `SPEC-000`: baseline repository, CI, preview và design tokens Stitch.
2. `SPEC-001`: Supabase local + schema base + generated types.
3. `SPEC-002`: Auth SSR email/password + protected routes.
4. `SPEC-003`: Profile và authorization matrix.
5. `SPEC-004`: Birth Profile validation + RLS CRUD.
6. `SPEC-005`: xác nhận và create-chart use case.
7. `SPEC-006`: Kho lá số động.
8. `SPEC-007`: HoroscopeEngine v1 + golden fixtures.
9. `SPEC-008`: chart workspace route động.
10. `SPEC-009`: content/search/article detail.
11. `SPEC-010`: expert/profile/consultation.
12. `SPEC-011`: community CRUD/detail.
13. `SPEC-012`: redacted sharing.
14. `SPEC-013`: knowledge ingestion/RAG.
15. `SPEC-014`: interpretation/chat.
16. `SPEC-015`: dashboard/admin/moderation.
17. `SPEC-016`: observability, security, UAT và production.

Mỗi SPEC phải có: mục tiêu, out-of-scope, Stitch frame liên quan, data contract, migration/RLS nếu có, acceptance criteria, test plan, privacy review và rollback note.

## 8. Đầu vào chủ dự án cần cung cấp

### Chặn Engine production

- Trường phái Tử Vi và rule-set đã chốt.
- Người xác nhận chuyên môn.
- Ít nhất 20 golden fixtures không dùng dữ liệu cá nhân trái phép.
- Danh mục cung/sao và nguồn đối chiếu.

### Chặn AI/RAG production

- Tài liệu có quyền sử dụng, nguồn, phiên bản và người duyệt.
- Giọng văn, disclaimer và danh sách chủ đề phải từ chối.
- Bộ ít nhất 50 câu hỏi AI eval.
- Hạn mức chi phí OpenAI.

### Chặn public launch

- Supabase, OpenAI, Vercel và Sentry environments.
- Domain, email hỗ trợ, Privacy Policy, Terms, AI disclaimer, Community Rules.
- Admin/moderator chịu trách nhiệm vận hành.
- Chính sách lưu/xóa dữ liệu và backup.

## 9. Definition of Done cho web động MVP

- Tất cả 18 nhóm màn hình Stitch có Web/Mobile đạt visual acceptance.
- Không còn dữ liệu nghiệp vụ chạy từ `demo-data.ts`, `sessionStorage` hoặc `localStorage`.
- Auth, ownership, role và RLS được kiểm tra bằng negative tests.
- Engine deterministic, versioned và đạt golden fixtures.
- AI chỉ chạy sau adapter, dùng nguồn đã duyệt, có safety/disclaimer/eval.
- Redacted sharing không rò dữ liệu qua HTML/API/metadata.
- CI, preview, production build, backup/restore và monitoring hoạt động.
- Không có P0/P1; không bỏ qua privacy/security để kịp ngày.

## 10. Tài liệu kỹ thuật tham chiếu

- Supabase SSR client cho Next.js: <https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs>
- Chọn Supabase package theo mô hình session: <https://supabase.com/docs/guides/auth/choosing-a-server-package>
- Supabase Data API security/RLS: <https://supabase.com/docs/guides/api/securing-your-api>
- Supabase RAG kèm permissions: <https://supabase.com/docs/guides/ai/rag-with-permissions>
- OpenAI API quickstart/Responses API: <https://platform.openai.com/docs/quickstart/make-your-first-api-request>
- OpenAI data controls: <https://platform.openai.com/docs/models/default-usage-policies-by-endpoint>
- Vercel environments: <https://vercel.com/docs/environment-variables>
- Vercel deployment flow: <https://vercel.com/docs/projects/deploy-from-cli>
