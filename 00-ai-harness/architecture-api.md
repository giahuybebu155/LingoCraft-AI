> **Liên kết ngữ cảnh:** [Architecture Skill](./architecture-skill.md) | [Module Data Model](./architecture-data-model.md) | [Module AI Contract](./architecture-ai-contract.md) | [Requirements Contract](./requirements-contract.md) | [Glossary](./glossary.md)

# Module: API (Node.js + Express)

**Từ viết tắt trong file:** API, REST, HTTP, US, AC, BR, JSON. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module viết `04-architecture/api-spec.md`: mọi endpoint của BE, ai được gọi, nhận gì, trả gì, lỗi gì.

## Mục tiêu

Agent code FE và BE làm song song trên cùng một hợp đồng. Test integration (Supertest) viết được trực tiếp từ bảng lỗi của từng endpoint.

## Đầu vào

- Mục "Thực thể", "Quyền", AC của từng US.
- `db-schema.md` (kiểu, ma trận quyền: cột API), `ai-contract.md` (tác vụ AI, mã lỗi), `software-architecture.md` §3 (ranh giới FE ↔ BE).
- `prototype-screens.md` (chữ người dùng thấy cho từng lỗi).

## Đầu ra: `04-architecture/api-spec.md`

````markdown
## TL;DR
## 1. Quy ước chung     — base path `/api/v1`, xác thực (Bearer ID token), định dạng lỗi, phân trang, idempotency
## 2. Middleware         — thứ tự: requestId → auth → accountStatus → role/tripMember → validate (Zod) → handler → errorHandler
## 3. Bảng endpoint      — Method | Path | Mô tả | Quyền | US | Sprint
## 4. Chi tiết           — mỗi endpoint: Quyền · Input (ts, tham chiếu kiểu db-schema) · Output · Các bước · Lỗi (mã | HTTP | khi nào | chữ người dùng thấy) · AC phủ
## 5. Mã lỗi dùng chung  — mã | HTTP | ý nghĩa | FE xử lý
## 6. Realtime (không qua API) — collection FE lắng nghe trực tiếp, điều kiện Rules
## Giả định
## Bàn giao
````

## Quy tắc

- **Chỉ endpoint có US hoặc NFR cần.** Không thêm CRUD "cho đủ bộ".
- **REST danh từ số nhiều**, lồng theo chuyến: `/trips/:tripId/tasks/:taskId`. Hành động không phải CRUD dùng động từ con: `/invites/:code/accept`, `/users/:uid/lock`.
- **Quyền kiểm ở server** theo ma trận `db-schema.md`; không tin trường client gửi (ví dụ `organizerId`, `role`).
- **Mỗi lỗi có mã chữ thường gạch nối** (`account-locked`, `not-trip-member`) và chữ người dùng thấy lấy nguyên văn từ `prototype-screens.md`; thiếu thì `[chữ: chờ GĐ2]`.
- **Không lộ thông tin**: tài nguyên của chuyến mình không thuộc trả 403 không kèm tên chuyến (US-SETUP-02-AC04); lỗi 500 không trả stack trace.
- **Thao tác tốn tiền hoặc bấm lặp** (sinh lịch AI, áp dụng lịch, tham gia chuyến) có idempotency: header `Idempotency-Key` hoặc kiểm trạng thái.
- Input / output dùng tên kiểu trong `db-schema.md`; không định nghĩa lại trường.

## Kiểm tra trước khi xong

- [ ] Mọi thao tác ghi trong US có endpoint; mọi endpoint có US.
- [ ] Mọi AC lỗi và AC quyền của US khớp một dòng lỗi của endpoint.
- [ ] Mọi mã lỗi của `ai-contract.md` có trong §5.
- [ ] Không secret, không giá trị biến môi trường trong file.
