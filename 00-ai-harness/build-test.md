> **Liên kết ngữ cảnh:** [Build Skill](./build-skill.md) | [Story](./build-story.md) | [Test Cases](../05-development/test-cases.md) | [AI Contract §8](../04-architecture/ai-contract.md) | [Glossary](./glossary.md)

# Module: Test (test case, test data, kết quả)

**Từ viết tắt trong file:** AC, TC, US, BR, NFR, API, FE / BE, CI. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module đáp ứng hai đầu ra của T4: **test case và test data**, **kết quả unit/integration test**. T5 dùng lại để viết test report và Defect Log.

## 1. Mức test

| Mức | Công cụ | Ở đâu | Kiểm gì |
|---|---|---|---|
| Unit | Vitest | `packages/shared/test`, `apps/api/test` (hàm thuần) | Quy tắc nghiệp vụ (BR), kiểm input, hàm tiện ích |
| Integration API | Vitest + Supertest, phụ thuộc giả (`test/fakes.ts`) | `apps/api/test` | Endpoint: quyền, mã lỗi, ghi đúng dữ liệu, AC phía server |
| Integration Emulator | Vitest + Supertest + Firebase Emulator (`npm run test:emulator`) | `apps/api/test/emulator` | Hành vi phụ thuộc Firebase thật: token, khoá, thu hồi phiên, đọc ghi Firestore |
| Rules | `@firebase/rules-unit-testing` + Emulator | `apps/api/test/emulator/rules.emulator.test.ts` | Mỗi dòng ma trận quyền `db-schema.md` §5 |
| Component | Vitest + Testing Library (jsdom) | `apps/web/test` | Trạng thái màn hình, xử lý mã lỗi, form giữ dữ liệu khi lỗi |
| Test tay | Trình duyệt, checklist trong `test-cases.md` | — | Thứ khó tự động: email OTP thật, bản đồ, realtime hai trình duyệt, responsive |

## 2. Từ AC ra TC

- Mỗi AC có **ít nhất một** TC. AC có nhánh (biên, quyền, lỗi) thì mỗi nhánh một TC.
- Mã TC: `TC-<EPIC>-<nn>-<mm>` theo story (ví dụ `TC-AUTH-03-02` cho story US-AUTH-03). TC không gắn story (hạ tầng) dùng `TC-API-…`, `TC-WEB-…`.
- Tên test bắt đầu bằng mã TC và mã AC: `it('TC-AUTH-03-02 (AC02): sai mã 3 lần → otp-attempts-exceeded', …)`.
- Kiểm **hành vi người dùng thấy và hợp đồng**, không kiểm chi tiết cài đặt.

| Loại AC | TC tối thiểu |
|---|---|
| Đường chính | Gọi đúng → kết quả đúng, dữ liệu ghi đúng |
| Quyền | Không đăng nhập → 401; sai vai trò / không thuộc chuyến → 403 đúng mã, không lộ dữ liệu |
| Biên | Giá trị nhỏ nhất, lớn nhất, rỗng, trùng, bấm lặp (idempotency) |
| Lỗi dịch vụ ngoài | Gemini timeout / JSON hỏng, SMTP lỗi, Places không tìm thấy → đúng mã lỗi `api-spec.md` §5 |

## 3. Test data

- **Không dùng dữ liệu cá nhân thật.** Email dạng `an.sv@example.test`, số điện thoại giả.
- Dữ liệu dùng chung đặt ở `apps/api/test/fixtures/` (người dùng mẫu theo persona P1, P2; chuyến Đà Nẵng 3 ngày 4 người).
- Đầu ra Gemini mẫu ở `apps/api/test/fixtures/ai/` theo `ai-contract.md` §8 (T1–T8): một file hợp lệ, một file thiếu trường, một file địa điểm bịa…
- Seed cho Emulator ở `apps/api/seed/` (`db-schema.md` §8); seed chạy lại được nhiều lần cho cùng kết quả.
- Test không phụ thuộc thứ tự; mỗi test tự tạo dữ liệu hoặc xoá Emulator trước khi chạy.

## 4. Chạy và ghi kết quả

| Khi nào | Lệnh | Ghi ở đâu |
|---|---|---|
| Mỗi bước code | `npm test -w <package>` | — |
| Trước PR | `npm run lint && npm run typecheck && npm test && npm run build` | Dán tóm tắt (số test, số pass) vào mô tả PR |
| Mỗi PR | CI tự chạy | Tab Checks của PR |
| Cuối sprint | `npm test` ở `main` + test tay | `05-development/test-cases.md` §3 "Kết quả theo sprint" |

- Test fail: sửa code hoặc sửa test **có lý do** (AC đổi, test sai). Không xoá, không `skip` test để CI xanh.
- Lỗi tìm ra khi test tay mà chưa sửa trong PR: ghi vào `05-development/test-cases.md` §4 (tiền thân của Defect Log ở T5).

## 5. Kiểm tra trước khi báo xong

- [ ] Mọi AC của story có TC trong bảng `test-cases.md` §2.
- [ ] TC tự động có tên mang mã TC; TC tay có kết quả, ngày, vai trò người chạy.
- [ ] Không có test bị `skip` hoặc `only`.
