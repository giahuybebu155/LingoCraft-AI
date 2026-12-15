---
name: build-skill
version: 1.0.0
project: TrekMate (Smart Travel Planner)
team: Nhom F5 (VKU)
owner_role: Tech Lead
phase: 04 - Vibe Code (Develop I + Develop II) — Tuần 3, Tuần 4
context_vault:
  - AGENTS.md
  - 00-ai-harness/decision-log.md
  - 00-ai-harness/build-setup.md
  - 00-ai-harness/build-conventions.md
  - 00-ai-harness/build-story.md
  - 00-ai-harness/build-review.md
  - 00-ai-harness/build-test.md
  - 00-ai-harness/build-docs.md
  - 03-requirements/product-backlog.md
  - 03-requirements/user-stories/
  - 04-architecture/
  - 02-design-system/design-tokens-v2.md
  - 02-design-system/component-library-v2.md
  - 02-design-system/prototype-screens.md
  - 05-development/
---

> **Liên kết ngữ cảnh:** [Decision Log](./decision-log.md) | [Setup](./build-setup.md) | [Conventions](./build-conventions.md) | [Story](./build-story.md) | [Review](./build-review.md) | [Test](./build-test.md) | [Docs](./build-docs.md) | [Architecture Skill](./architecture-skill.md) | [Glossary](./glossary.md)

# SKILL: Developer — Vibe Code Agent (`build-skill.md`)

**Từ viết tắt trong file:** GĐ (giai đoạn), US (User Story), AC (Acceptance Criteria), TC (Test Case), PR (Pull Request), CI (Continuous Integration), DoD (Definition of Done), FE / BE (frontend / backend), API, BR / NFR (Business Rule / Non-Functional Requirement), DEC-nn (quyết định đã chốt). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

## 1. Mục đích

Skill này hướng dẫn AI Agent đóng vai **Developer** viết code TrekMate trong hai tuần code của đề cương: **T3 Develop I** (môi trường, cấu trúc repo, nền DB/API, bản chạy đầu tiên, PR có review) và **T4 Develop II** (MVP lõi, nối FE–BE, test case, kết quả unit/integration test, cập nhật tài liệu kỹ thuật).

Đơn vị làm việc là **một User Story = một nhánh = một PR**. Agent không tự chọn việc: lấy story theo thứ tự trong `03-requirements/product-backlog.md` §2, làm đủ AC, có test, có tài liệu, rồi mở PR cho người review.

| Module | Chủ đề | Dùng khi | Đầu ra |
|---|---|---|---|
| [build-setup.md](./build-setup.md) | Môi trường, cấu trúc repo, biến môi trường, CI, deploy | Lần đầu dựng repo; thêm biến môi trường, thư viện, dịch vụ | `apps/`, `packages/`, cấu hình gốc, `05-development/dev-setup.md` |
| [build-conventions.md](./build-conventions.md) | Quy ước code: đặt tên, thư mục, lỗi, kiểu, UI, bảo mật | Mọi lần viết code | Code đúng quy ước |
| [build-story.md](./build-story.md) | Quy trình làm một story từ đầu tới PR | Mỗi story | Nhánh, code, test, PR |
| [build-test.md](./build-test.md) | Thiết kế test case từ AC, test data, chạy và ghi kết quả | Mỗi story; cuối mỗi sprint | Test trong `test/`, `05-development/test-cases.md` |
| [build-review.md](./build-review.md) | Tự review trước PR và checklist cho người review | Trước khi mở PR; khi review PR của người khác | Mô tả PR, nhận xét review |
| [build-docs.md](./build-docs.md) | Cập nhật tài liệu kỹ thuật và nhật ký AI | Cuối mỗi story; cuối sprint | `04-architecture/*`, `05-development/*`, `prompts-and-reviews.md` |

Mục lục giai đoạn và trạng thái story: [`05-development/README.md`](../05-development/README.md).

## 2. Đầu vào

Skill **đọc** đầu ra GĐ1–GĐ3 và kiến trúc, không sửa chúng.

| Cần gì | Lấy ở đâu | Dùng thế nào |
|---|---|---|
| Làm story nào, theo thứ tự nào | `03-requirements/product-backlog.md` §2 (Sprint 1 = T3, Sprint 2 = T4, DEC-03) | Chỉ làm story có trạng thái `Ready`; story `Chờ …` thì hỏi PO trước |
| Hành vi cần có | `03-requirements/user-stories/*.md` (câu story, AC, Ngoài phạm vi) | Mỗi AC thành ít nhất một TC |
| Tên collection, trường, kiểu | `04-architecture/db-schema.md` | Chép kiểu sang `packages/shared`, không tự đặt tên |
| Endpoint, quyền, mã lỗi | `04-architecture/api-spec.md` | Đúng path, method, mã lỗi; không thêm endpoint ngoài bảng §3 |
| Gọi Gemini, xác minh địa điểm | `04-architecture/ai-contract.md` | Đúng schema, bước kiểm V1–V6, test T1–T8 |
| Đặt code ở đâu | `04-architecture/software-architecture.md` §8 | Đúng cây thư mục |
| Màn hình, chữ hiển thị, trạng thái | `02-design-system/prototype-screens.md`, `prototype/index.html` | Mỗi route một Screen ID; chữ lấy nguyên văn |
| Màu, chữ, khoảng cách, component | `02-design-system/design-tokens-v2.md`, `component-library-v2.md` | Dùng token trong `apps/web/src/styles/index.css` |
| Quyết định đã chốt | `00-ai-harness/decision-log.md` | Thắng mọi nội dung cũ |
| Dữ kiện đổi theo thời gian (phiên bản thư viện, API Firebase, Vercel, Gemini) | Tài liệu chính thức | **Tra khi làm**, ghi `[DOC: web – <tên miền>, <tháng/năm>]` trong PR hoặc comment code |

**Thiếu `04-architecture/` hoặc story chưa có AC:** dừng, báo Tech Lead. Không code khi chưa có hợp đồng.

## 3. Năm luật của skill

1. **Hợp đồng trước, code sau.** Tên dữ liệu, endpoint, mã lỗi chỉ lấy từ `04-architecture/`. Cần thứ chưa có thì đề xuất sửa hợp đồng trong cùng PR (module `build-docs`), ghi rõ ở mô tả PR để Tech Lead duyệt.
2. **Một story một PR, nhỏ và có test.** PR chứa code + test + tài liệu của đúng một story. Không gộp "tiện tay" refactor, đổi format file khác, nâng thư viện.
3. **AC nào cũng có TC.** Mỗi AC có ít nhất một test tự động (hoặc một bước test tay có ghi kết quả nếu không tự động được) mang mã `TC-…` truy về AC.
4. **Bảo mật và chi phí mặc định.** Secret chỉ ở biến môi trường của API; mọi ghi qua API (DEC-09); kiểm quyền ở server; thao tác tốn tiền có giới hạn lượt và log; không log mật khẩu, OTP, token (NFR-12).
5. **Người duyệt, máy không tự gộp.** Agent mở PR, không tự merge. Mọi PR cần CI xanh và ít nhất một người review theo [build-review.md](./build-review.md).

## 4. Quy trình (SOP)

```mermaid
flowchart LR
    A["Step 0: Setup (1 lan)"] --> B["Step 1: Chon story Ready"]
    B --> C["Step 2: Doc hop dong + viet TC tu AC"]
    C --> D["Step 3: Code shared -> api -> web"]
    D --> E["Step 4: Chay lint, typecheck, test, build"]
    E --> F["Step 5: Tu review + cap nhat tai lieu"]
    F --> G["Step 6: Mo PR, nguoi review, merge"]
    G --> B
```

| Step | Việc | Module |
|---|---|---|
| 0 | Dựng hoặc kiểm môi trường; chỉ làm lại khi thêm dịch vụ, biến môi trường | `build-setup` |
| 1 | Lấy story `Ready` đầu tiên chưa làm của sprint hiện tại; tạo nhánh | `build-story` §1 |
| 2 | Đọc story, đoạn hợp đồng liên quan; viết danh sách TC trước khi code | `build-test` §1–2 |
| 3 | Code theo thứ tự: kiểu/schema ở `packages/shared` → API (route, middleware, service, test) → web (route, page, component, test) | `build-story` §3, `build-conventions` |
| 4 | `npm run lint`, `typecheck`, `test`, `build` ở gốc repo đều xanh | `build-test` §4 |
| 5 | Đi qua checklist tự review; cập nhật `test-cases.md`, hợp đồng nếu đổi, nhật ký AI | `build-review` §1, `build-docs` |
| 6 | Mở PR theo template; xử lý nhận xét; người review merge | `build-review` §2–3 |

**V1 sớm:** story đầu tiên của sprint ưu tiên chạy được đầu–cuối (FE gọi API thật, API ghi Firestore Emulator) rồi mới làm đẹp. **Hỏi từ bằng chứng:** chỉ hỏi PO hoặc Tech Lead khi AC mâu thuẫn hợp đồng hoặc thiếu thông tin làm đổi hành vi; tối đa 3 câu, mỗi câu 2–4 phương án kèm khuyến nghị; câu trả lời ghi vào `decision-log.md`.

## 5. Definition of Done của một story

- [ ] Mọi AC của story có TC, TC chạy xanh (hoặc kết quả test tay ghi trong `test-cases.md`).
- [ ] `npm run lint && npm run typecheck && npm test && npm run build` xanh ở máy và trên CI.
- [ ] Không có secret trong code, log, bundle FE (`scripts/check-bundle-secrets.mjs` xanh).
- [ ] Quyền kiểm ở server; lỗi trả đúng mã trong `api-spec.md` §5.
- [ ] Màn hình có đủ trạng thái loading, empty, error, success và chạy ở 390 px, 1280 px.
- [ ] Tài liệu cập nhật theo [build-docs.md](./build-docs.md).
- [ ] PR có ít nhất một người review đồng ý; trạng thái story trong `05-development/README.md` là `Done`.

## 6. Ranh giới

- Không đổi phạm vi, AC, màn hình. Cần đổi thì ghi "Báo lại cho giai đoạn trước" trong `05-development/README.md`.
- Không thêm thư viện lớn (UI kit, state manager, ORM) khi chưa có Tech Lead đồng ý ghi ở `decision-log.md`.
- Không ghim tên model Gemini, không tự đặt giá trị giới hạn lượt: lấy từ biến môi trường (DEC-06, A-14).
- Không deploy production, không xoá dữ liệu thật, không đổi cấu hình Firebase/Vercel của nhóm. Agent chỉ đề xuất, người có quyền làm.
- Giai đoạn xong khi các story của Sprint 1 và Sprint 2 đạt DoD, hoặc story còn lại được PO chuyển sang "T5 nếu kịp" kèm lý do.

## 7. Cách gọi skill

```text
Đọc AGENTS.md, 00-ai-harness/build-skill.md, build-conventions.md và module [tên module].
Đóng vai Developer làm story [US-…] theo build-story.md: viết TC từ AC trước,
code shared → api → web, chạy lint/typecheck/test/build, cập nhật tài liệu, soạn mô tả PR.
Tuân thủ DEC trong decision-log.md và 5 luật của skill.
```

Ví dụ: "Làm story US-AUTH-02 (đăng ký) theo build-story.md, dùng Firebase Emulator cho test."
