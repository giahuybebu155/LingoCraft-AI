> **Liên kết ngữ cảnh:** [Showcase Skill](./showcase-skill.md) | [AGENTS.md](../AGENTS.md) | [Nhật ký AI](./prompts-and-reviews.md) | [Decision Log](./decision-log.md) | [Glossary](./glossary.md)

# Module: AI Skills Kit

**Từ viết tắt trong file:** GĐ, AI, PR, US, DEC, T1–T6. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh `07-showcase/ai-skills-kit.md`: bộ skill nhóm đã xây để AI làm từng giai đoạn, đóng gói để **nhóm khác dùng lại được** và để giảng viên thấy cách nhóm kiểm soát AI.

## 1. Cấu trúc

````markdown
## TL;DR               — bộ kit gồm gì, dùng với công cụ AI nào, cách bắt đầu trong 3 bước
## 1. Bản đồ skill      — bảng §2 module này
## 2. Cách dùng         — AGENTS.md là điểm vào; cách gọi skill (mục "Cách gọi" của từng skill); file trỏ cho từng công cụ
## 3. Cơ chế kiểm soát AI — §3 module này
## 4. Kết quả thực tế   — §4 module này
## 5. Dùng cho dự án khác — thay gì, giữ gì (§5)
## 6. Giới hạn đã biết
````

## 2. Bản đồ skill

Một dòng cho mỗi skill, theo thứ tự giai đoạn:

| GĐ | Tuần | Skill chính | Module | Đầu ra | Vai trò dùng |
|---|---|---|---|---|---|
| GĐ1 Discovery | T1–T2 | `skill.md` | `po-kit.md` | `01-discovery/` | PO |
| GĐ2 Design System | T2 | `ui-ux-skill.md` | `ui-ux-prototype.md` | `02-design-system/` | Designer, Developer |
| GĐ3 Requirements + Architecture | T2 | `requirements-skill.md`, `architecture-skill.md` | `requirements-*`, `architecture-*` | `03-requirements/`, `04-architecture/` | PO, Tech Lead |
| GĐ4 Vibe Code | T3–T4 | `build-skill.md` | `build-*` | `apps/`, `05-development/` | Developer, Tech Lead |
| GĐ5 Release & Showcase | T5–T6 | `release-skill.md`, `showcase-skill.md` | `release-*`, `showcase-*` | `06-release/`, `07-showcase/` | Tester, PO, Scrum Master |

Lấy số module, số luật, số bước của từng skill bằng cách **đọc file thật**, không chép từ trí nhớ.

## 3. Cơ chế kiểm soát AI

Tổng hợp các cơ chế đang có trong repo, mỗi cơ chế một ví dụ thật:

| Cơ chế | Ở đâu | Ví dụ |
|---|---|---|
| Một điểm vào cho mọi công cụ AI | `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md` | |
| Quyết định thắng nội dung cũ | `decision-log.md` | DEC-nn đã sửa một hướng AI làm lệch |
| Thẻ nguồn, ID, truy vết | `requirements-contract.md` | |
| Hợp đồng trước, code sau | `04-architecture/`, `build-skill.md` Luật 1 | |
| Test tự động, CI | `.github/workflows/ci.yml` | lỗi AI sinh bị CI bắt |
| Người review | `build-review.md`, PR template | |
| Nhật ký Human-in-the-loop | `prompts-and-reviews.md` | |

## 4. Kết quả thực tế

- Đếm từ `prompts-and-reviews.md`: số lần AI sinh đầu ra được ghi, nhóm lỗi AI hay mắc (lệch phạm vi, bịa dữ liệu, sai tên hợp đồng, phiên bản thư viện…), cách nhóm sửa.
- Chọn 3 ví dụ tiêu biểu "AI làm sai → skill/luật nào bắt → sửa thế nào", mỗi ví dụ có link PR hoặc file.
- Không đưa con số năng suất (ví dụ "nhanh gấp 3") nếu không đo.

## 5. Dùng cho dự án khác

- **Giữ nguyên:** cấu trúc skill (mục đích, đầu vào, luật, SOP, ranh giới, cách gọi), quy tắc chung, PR template, CI.
- **Thay:** tên sản phẩm, persona, stack trong DEC, token thiết kế, hợp đồng API/DB.
- Ghi danh sách file cần thay theo thứ tự.

## Kiểm tra trước khi báo xong

- [ ] Mọi skill trong `00-ai-harness/` có dòng trong bản đồ; không liệt kê skill không tồn tại.
- [ ] Mỗi cơ chế kiểm soát có ví dụ thật có link.
- [ ] Skill bên thứ ba trong `.agents/skills/` ghi rõ là tham khảo, không phải của nhóm.
