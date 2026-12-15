> **Liên kết ngữ cảnh:** [Architecture Skill](./architecture-skill.md) | [Decision Log](./decision-log.md) | [Requirements Contract](./requirements-contract.md) | [PRD](../03-requirements/prd.md) | [Glossary](./glossary.md)

# Module: Solution Architecture

**Từ viết tắt trong file:** C4 (Context, Container, Component, Code), ADR, NFR, FE / BE, CI (Continuous Integration), SDK (Software Development Kit). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module viết `04-architecture/software-architecture.md`: hệ thống gồm những khối nào, nói chuyện với nhau ra sao, chạy ở đâu, code đặt ở thư mục nào, và vì sao chọn như vậy.

## Mục tiêu

Người mới vào nhóm (hoặc agent code) đọc một file là biết: request đi từ trình duyệt tới Firestore và Gemini qua những bước nào; việc gì FE làm, việc gì bắt buộc qua BE; mỗi NFR được đáp ứng bằng cơ chế nào.

## Đầu vào

- `decision-log.md` DEC-04…DEC-08 (stack, deploy, repo, AI tool).
- `prd.md` §3 (vai trò), §6 (NFR), §7 (phụ thuộc, rủi ro).
- US có ghi chú kỹ thuật: US-SETUP-01/02/03, US-PLAN-01, US-COLLAB-03, US-ADMIN-01.
- Tài liệu chính thức của nền tảng deploy và Firebase (tra khi chạy).

## Đầu ra: `04-architecture/software-architecture.md`

````markdown
---
topic: Software Architecture
status: DRAFT
sources: [...]
updated: dd/mm/yyyy
---
> **Liên kết ngữ cảnh:** ...
# Kiến trúc giải pháp — TrekMate MVP
**Từ viết tắt trong file:** ...
## TL;DR
## 1. Bối cảnh hệ thống (C4 mức 1)       — Mermaid: người dùng, Admin, TrekMate, dịch vụ ngoài
## 2. Container (C4 mức 2)               — Mermaid: SPA, API, Firestore, Auth, Gemini, Maps, email
## 3. Ranh giới FE ↔ BE                  — bảng: việc | ở đâu | lý do
## 4. Luồng chính                         — Mermaid sequenceDiagram: đăng ký + OTP, sinh lịch AI, khoá tài khoản, checklist realtime
## 5. Bảo mật                             — xác thực, phân quyền, secret, CORS, log
## 6. Đáp ứng NFR                         — bảng: NFR | cơ chế | nơi kiểm
## 7. Deploy và môi trường                — Mermaid deploy; bảng biến môi trường (chỉ tên)
## 8. Cấu trúc repo code                  — cây thư mục apps/, packages/
## 9. ADR                                 — mỗi quyết định một mục: Bối cảnh / Quyết định / Phương án loại / Hệ quả
## Giả định
## Báo lại cho giai đoạn trước
## Bàn giao
````

## Quy tắc

- **Sơ đồ là Mermaid**, nhãn tiếng Việt không dấu để mọi trình xem đều hiện.
- **Ranh giới FE ↔ BE rõ ràng:** dùng BE khi cần secret, gọi API ngoài, ghi trường chỉ server được ghi, kiểm quy tắc nghiệp vụ (BR), ghi nhiều document cần nhất quán. Chỉ đọc realtime thì FE đọc thẳng Firestore qua Security Rules.
- **Mỗi NFR có cơ chế và nơi kiểm**, không viết "hệ thống đảm bảo…" chung chung.
- **ADR ngắn:** 4 dòng mỗi mục. ADR đã chốt bởi PO ghi `[DEC: DEC-nn]`; ADR Tech Lead đề xuất ghi `[PROP]` cho tới khi vào decision-log.
- **Không vẽ thêm khối không có US cần** (ví dụ microservice, hàng đợi, cache riêng) — bài học AUDIT trong `prompts-and-reviews.md`.
- Giới hạn nền tảng (thời gian chạy tối đa của function, kích thước bundle) tra tài liệu chính thức và ghi nguồn.

## Kiểm tra trước khi xong

- [ ] Có đủ 4 luồng chính ở §4, mỗi luồng khớp AC của US tương ứng.
- [ ] Mọi NFR-01…NFR-12 có dòng ở §6 (hoặc ghi rõ "không thuộc kiến trúc").
- [ ] Cấu trúc repo đúng DEC-07; tên biến môi trường không kèm giá trị.
- [ ] Mỗi ADR có phương án bị loại và hệ quả.
