> **Liên kết ngữ cảnh:** [Build Skill](./build-skill.md) | [Story](./build-story.md) | [Review](./build-review.md) | [API Spec](../04-architecture/api-spec.md) | [DB Schema](../04-architecture/db-schema.md) | [Design Tokens](../02-design-system/design-tokens-v2.md) | [Glossary](./glossary.md)

# Module: Conventions (quy ước code)

**Từ viết tắt trong file:** FE / BE, API, UI, ESM, BR, NFR, AC, TC, WCAG (Web Content Accessibility Guidelines). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Đây là quy ước code **duy nhất** của repo. ESLint và Prettier kiểm phần máy kiểm được; phần còn lại người review kiểm theo [build-review.md](./build-review.md).

## 1. Chung

| Mục | Quy ước |
|---|---|
| Ngôn ngữ | TypeScript `strict` + `noUncheckedIndexedAccess`; không dùng `any` (dùng `unknown` rồi thu hẹp) |
| Module | ESM. Trong `apps/api` và `packages/shared` import nội bộ có đuôi `.js` (`./app.js`); trong `apps/web` không cần đuôi |
| Định dạng | Prettier (`singleQuote`, `printWidth: 100`); `npm run format` trước khi commit |
| Tên file | `kebab-case.ts` cho module; `PascalCase.tsx` cho React component; test `*.test.ts(x)` trong `test/` của từng package |
| Tên biến, hàm | `camelCase`; kiểu và component `PascalCase`; hằng số danh sách `UPPER_SNAKE_CASE` |
| Ngôn ngữ trong code | Tên định danh tiếng Anh. Comment, chữ hiển thị, message lỗi tiếng Việt có dấu |
| Comment | Ghi **vì sao** và **truy về đâu** (`US-…-ACnn`, `BR-nn`, `NFR-nn`, mục tài liệu). Không comment lại điều code đã nói |
| Tên dữ liệu | Collection, trường, enum đúng `db-schema.md`; endpoint, mã lỗi đúng `api-spec.md`. Kiểu đặt một lần trong `packages/shared` |

## 2. `packages/shared`

- Chỉ chứa thứ cả FE và BE cùng cần: kiểu domain, Zod schema của input API, mã lỗi, quy tắc nghiệp vụ thuần (BR-01, BR-02, BR-05 tính ngân sách, quyết toán).
- Không import Firebase, Express, React. Không đọc biến môi trường.
- Mỗi hàm nghiệp vụ có unit test.

## 3. API (`apps/api`)

| Mục | Quy ước |
|---|---|
| Cấu trúc | `routes/<tài-nguyên>.ts` (khai báo route, gọi service) · `middleware/` · `services/<miền>/` (logic, gọi Firestore, Gemini, Places, SMTP) · `lib/` (logger, firebase-admin, lỗi) · `config/env.ts` |
| Thứ tự middleware | `requestId → cors/json → auth → accountStatus → requireAdmin / tripAccess → validate → handler → notFound → errorHandler` (`api-spec.md` §2) |
| Kiểm quyền | Gắn router trong `routes/index.ts` với **một** bộ có sẵn trong `middleware/guards.ts` theo cột Quyền của `api-spec.md` §3: `pendingOrActive`, `user`, `admin`, `tripMember`, `tripOrganizer`. Không tự ghép `auth`, `accountStatus` lẻ. Router con có `:tripId` dùng `Router({ mergeParams: true })` |
| Lỗi | Handler `throw new AppError('<mã>', '<chữ người dùng thấy>', extra?)`. Không `res.status(...).json(...)` tay cho lỗi. Mã chỉ lấy từ `ERROR_HTTP_STATUS` |
| Input | Kiểm bằng Zod schema từ `packages/shared` qua middleware `validate`. Không tin trường client gửi như `organizerId`, `role`, `memberIds` |
| Ghi Firestore | Chỉ qua Admin SDK trong `services/`. Thao tác nhiều bước dùng transaction hoặc batch (FR-21 không trùng thành viên, lượt AI) |
| Thao tác tốn tiền | Kiểm lượt trước khi gọi (US-SETUP-03), có timeout (Gemini 20 giây, Places 8 giây theo `ai-contract.md`), log `requestId`, `uid`, thời gian, kết quả |
| Log | `logger.log(level, msg, fields)`; **không** đưa mật khẩu, OTP, token, khoá API, nội dung email vào `fields` (NFR-12) |
| Testability | Service nhận phụ thuộc qua tham số (`createApp({ env, ... })`), để test thay Gemini, SMTP bằng bản giả |

## 4. Web (`apps/web`)

| Mục | Quy ước |
|---|---|
| Cấu trúc | `app/` (router, provider, layout) · `pages/<nhóm>/<Màn>Page.tsx` mỗi Screen ID một page (`auth/`, `user/`, `trip/`, `budget/`, `admin/`, `sys/`) · `components/` theo `component-library-v2.md` · `lib/` (`api-client.ts`, `firebase.ts`, hook realtime) |
| Gọi API | Chỉ qua `api<T>()` trong `lib/api-client.ts`; xử lý lỗi theo `ApiError.code` và cột "FE xử lý" của `api-spec.md` §5 |
| Đọc realtime | `onSnapshot` chỉ cho các collection ở `api-spec.md` §6; ghi luôn qua API (DEC-09) |
| Style | Tailwind với token trong `src/styles/index.css` (`bg-brand`, `text-ink`, `rounded-card`…). Không viết mã màu hex, không thêm token mới ngoài `design-tokens-v2.md` |
| Trạng thái | Mỗi màn hình có đủ loading, empty, error, success như `prototype-screens.md`; lỗi form hiện dưới trường, không xoá dữ liệu đã nhập |
| Chữ hiển thị | Lấy nguyên văn từ `prototype-screens.md` hoặc `prototype/index.html`. Chưa có thì ghi `[chữ: chờ GĐ2]` trong comment và dùng chữ tạm rõ nghĩa |
| Truy cập | Nút và ô nhập cao tối thiểu 44 px (`min-h-11`), có nhãn; điều hướng bàn phím; `aria-live` cho thông báo; tương phản WCAG AA |
| Responsive | Mobile-first; kiểm ở 390 px và 1280 px |
| Quyền ở UI | Ẩn nút người dùng không được dùng, nhưng **không coi đó là bảo mật**: API vẫn kiểm |

## 5. Git

| Mục | Quy ước |
|---|---|
| Nhánh | `feat/<us-id>-<mô-tả-ngắn>` (ví dụ `feat/us-auth-02-register`), `fix/…`, `chore/…`, `docs/…` |
| Commit | Conventional Commits: `feat(api): đăng ký tài khoản pending (US-AUTH-02)`; một commit một ý |
| PR | Một story một PR, điền [template](../.github/pull_request_template.md); tiêu đề `US-…: <tên story>` |
| Merge | Squash merge sau khi CI xanh và ít nhất một người review đồng ý; xoá nhánh sau khi merge |
| Code AI sinh | Người mở PR chịu trách nhiệm như code tự viết; ghi trong mô tả PR phần nào AI sinh và đã kiểm gì |
