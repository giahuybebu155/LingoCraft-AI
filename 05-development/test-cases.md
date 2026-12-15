> **Liên kết ngữ cảnh:** [05-development](./README.md) | [Module Test](../00-ai-harness/build-test.md) | [User Stories](../03-requirements/user-stories/) | [API Spec §5](../04-architecture/api-spec.md) | [Glossary](../00-ai-harness/glossary.md)

# Test Cases và kết quả

**Từ viết tắt trong file:** TC (Test Case), AC (Acceptance Criteria), US (User Story), API, CI. Nghĩa đầy đủ ở [glossary.md](../00-ai-harness/glossary.md).

Cách viết TC, đặt mã và test data: [build-test.md](../00-ai-harness/build-test.md). File này là bằng chứng cho đầu ra T4 "test case + test data" và "kết quả unit/integration test"; T5 dùng làm đầu vào test report và Defect Log.

## 1. Test data

| Bộ dữ liệu | Ở đâu | Dùng cho |
|---|---|---|
| Biến môi trường tối thiểu (`WEB_ORIGIN=http://localhost:5173`, log tắt) | `apps/api/test/helpers.ts` | Mọi test API |
| Response `/health` giả, lỗi mạng giả | `apps/web/test/*.test.tsx` (mock `fetch`) | Test component |
| Người dùng, chuyến mẫu theo persona P1, P2 | `apps/api/test/fixtures/` | Từ US-SETUP-02 |
| Đầu ra Gemini mẫu T1–T8 | `apps/api/test/fixtures/ai/` | US-PLAN-01 (`ai-contract.md` §8) |

Không dùng email, số điện thoại thật; email mẫu dạng `<tên>@example.test`.

## 2. Bảng test case

Loại: **U** unit · **I** integration API · **C** component web · **T** test tay.

| TC | Truy về | Loại | Mô tả | File | Kết quả |
|---|---|---|---|---|---|
| TC-SETUP-01-01 | US-SETUP-01-AC01 | I | `GET /api/v1/health` trả 200, `status: ok` | `apps/api/test/health.test.ts` | ✅ |
| TC-SETUP-01-02 | api-spec §1 Request ID | I | Response có `X-Request-Id`; giữ id hợp lệ, thay id xấu | `apps/api/test/health.test.ts` | ✅ |
| TC-SETUP-01-03 | api-spec §1 CORS | I | Chỉ cho origin `WEB_ORIGIN` | `apps/api/test/health.test.ts` | ✅ |
| TC-SETUP-01-04 | US-SETUP-01-AC03 | U | Thiếu `WEB_ORIGIN` → dừng, nêu tên biến | `apps/api/test/env.test.ts` | ✅ |
| TC-SETUP-01-05 | US-SETUP-01-AC03 | U | Biến sai định dạng → báo tên, không in giá trị | `apps/api/test/env.test.ts` | ✅ |
| TC-SETUP-01-06 | US-SETUP-01-AC03 | U | Đủ biến → giá trị mặc định đúng | `apps/api/test/env.test.ts` | ✅ |
| TC-SETUP-01-07 | US-SETUP-01-AC01 | C | Trang chủ hiện "API hoạt động" khi `/health` ok | `apps/web/test/routes.test.tsx` | ✅ |
| TC-SETUP-01-08 | US-SETUP-01-AC01 | C | Trang chủ báo "Không kết nối được API" khi mất kết nối | `apps/web/test/routes.test.tsx` | ✅ |
| TC-SETUP-01-09 | US-SETUP-01-AC02 | T + CI | `scripts/check-bundle-secrets.mjs apps/web/dist` không thấy tên hoặc giá trị secret server | CI bước cuối | ✅ máy 15/12/2026 |
| TC-SETUP-01-10 | US-SETUP-01-AC01 | T | Trên URL Vercel: trang chủ và `/api/v1/health` thành công | — | ⏳ chờ tạo project Vercel |
| TC-SYS-01-01 | US-SYSTEM-01 (một phần) | C | Đường dẫn lạ → SYS-01 trạng thái 404 | `apps/web/test/routes.test.tsx` | ✅ |
| TC-API-ERR-01 | api-spec §1, §5 | I | Route lạ → 404 `not-found`, đúng dạng lỗi | `apps/api/test/errors.test.ts` | ✅ |
| TC-API-ERR-02 | api-spec §5 | I | `AppError` → đúng HTTP status và trường thêm | `apps/api/test/errors.test.ts` | ✅ |
| TC-API-ERR-03 | api-spec §1, NFR-12 | I | Lỗi lạ → 500 `internal`, không lộ message gốc, stack | `apps/api/test/errors.test.ts` | ✅ |
| TC-API-ERR-04 | api-spec §5 | I | Body JSON hỏng → 400 `validation-failed` | `apps/api/test/errors.test.ts` | ✅ |
| TC-WEB-API-01 | api-spec §1 Xác thực | C | `api()` gắn `Authorization: Bearer` khi có token | `apps/web/test/api-client.test.ts` | ✅ |
| TC-WEB-API-02 | api-spec §5 | C | Lỗi đúng dạng → `ApiError` giữ `code`, trường thêm | `apps/web/test/api-client.test.ts` | ✅ |
| TC-WEB-API-03 | api-spec §5 | C | Mã lạ hoặc mất mạng → `internal` | `apps/web/test/api-client.test.ts` | ✅ |
| TC-SHARED-01…03 | api-spec §5 | U | Mã lỗi viết thường gạch nối, HTTP 4xx/5xx, `isErrorCode` | `packages/shared/test/errors.test.ts` | ✅ |

## 3. Kết quả theo sprint

| Ngày | Nhánh / PR | Lệnh | Kết quả |
|---|---|---|---|
| 15/12/2026 | Khung GĐ4 (US-SETUP-01) | `npm run lint && npm run typecheck && npm test && npm run build` | Lint, typecheck, build xanh. Test: shared 3/3, api 10/10, web 6/6 (19/19 pass) |

Cuối Sprint 1 và Sprint 2 thêm một dòng tổng: số TC, pass/fail, số AC của sprint đã có TC.

## 4. Lỗi phát hiện chưa sửa

| ID | TC | Mô tả | Mức độ | Trạng thái |
|---|---|---|---|---|
| — | — | Chưa có | — | — |

T5 chuyển bảng này thành Defect Log (module GĐ5 `release-qa`).
