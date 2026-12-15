---
name: architecture-skill
version: 1.0.0
project: TrekMate (Smart Travel Planner)
team: Nhom F5 (VKU)
owner_role: Tech Lead & Backend Developer
phase: 03b - Architecture (kiến trúc giải pháp, database, API, AI contract) — cuối Tuần 2
context_vault:
  - 00-ai-harness/decision-log.md
  - 00-ai-harness/requirements-contract.md
  - 00-ai-harness/architecture-solution.md
  - 00-ai-harness/architecture-data-model.md
  - 00-ai-harness/architecture-api.md
  - 00-ai-harness/architecture-ai-contract.md
  - 00-ai-harness/glossary.md
  - 03-requirements/prd.md
  - 03-requirements/user-stories/
  - 03-requirements/product-backlog.md
  - 03-requirements/open-decisions.md
  - 02-design-system/prototype-screens.md
---

> **Liên kết ngữ cảnh:** [Decision Log](./decision-log.md) | [Requirements Contract](./requirements-contract.md) | [Module Solution](./architecture-solution.md) | [Module Data Model](./architecture-data-model.md) | [Module API](./architecture-api.md) | [Module AI Contract](./architecture-ai-contract.md) | [PRD](../03-requirements/prd.md) | [Glossary](./glossary.md)

# SKILL: Tech Lead — Architecture Agent (`architecture-skill.md`)

**Từ viết tắt trong file:** GĐ (giai đoạn), PO (Product Owner), PRD, FR / NFR / BR, US (User Story), AC (Acceptance Criteria), API, ADR (Architecture Decision Record), C4 (mô hình sơ đồ kiến trúc 4 mức), DEC-nn (quyết định đã chốt). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

## 1. Mục đích

Skill này hướng dẫn AI Agent đóng vai **Tech Lead** viết phần cuối của Tuần 2 (Define & Design): **kiến trúc giải pháp, thiết kế database, đặc tả API và hợp đồng AI**. Đầu ra nằm trong `04-architecture/` và là thứ duy nhất agent code ở GĐ4 (Vibe Code) đọc để biết đặt code ở đâu, đặt tên gì, gọi endpoint nào, kiểm quyền thế nào. Agent code không được tự đặt tên collection, trường hay endpoint ngoài các file này.

| Module | Chủ đề | Đầu ra trong `04-architecture/` |
|---|---|---|
| [architecture-solution.md](./architecture-solution.md) | Kiến trúc tổng thể: C4, luồng chính, deploy, cấu trúc repo code, ADR | `software-architecture.md` |
| [architecture-data-model.md](./architecture-data-model.md) | Collection Firestore, kiểu TypeScript, index, ma trận quyền | `db-schema.md` |
| [architecture-api.md](./architecture-api.md) | Endpoint Express, input/output, quyền, mã lỗi | `api-spec.md` |
| [architecture-ai-contract.md](./architecture-ai-contract.md) | Prompt, JSON Schema, kiểm tra đầu ra, lỗi, chi phí của Gemini | `ai-contract.md` |

Quy tắc chung (thẻ nguồn, ID, front matter, Liên kết ngữ cảnh, không ghi tên thành viên) dùng lại [requirements-contract.md](./requirements-contract.md) §1, §2, §8. Mục lục giai đoạn: `04-architecture/README.md`.

## 2. Đầu vào

Skill **đọc đầu ra** GĐ1–GĐ3, không làm lại việc của chúng.

| Cần gì | Lấy ở đâu | Dùng thế nào |
|---|---|---|
| Stack, nơi deploy, cách tổ chức code | `00-ai-harness/decision-log.md` DEC-04…DEC-08 | Nguồn quyết định, thẻ `[DEC: DEC-nn]` |
| Vai trò, thực thể nghiệp vụ, BR, NFR | `03-requirements/prd.md` §3, §3b, §5, §6 | Tên thực thể thành tên kiểu; BR thành kiểm tra phía server; NFR thành cấu hình |
| Hành vi cụ thể, quyền, lỗi | `03-requirements/user-stories/*.md` (Thực thể, Quyền, AC) | Mỗi endpoint và collection phải có US dùng |
| Thứ tự làm | `03-requirements/product-backlog.md` §2 | Thiết kế đủ cho sprint gần; phần "nếu kịp" chỉ cần khung |
| Giả định đang dùng | `03-requirements/open-decisions.md` A-1…A-14 | Ghi mã giả định cạnh chỗ phụ thuộc |
| Màn hình, chữ hiển thị lỗi | `02-design-system/prototype-screens.md` | Mã lỗi API ánh xạ sang chữ người dùng thấy |
| Dữ kiện kỹ thuật đổi theo thời gian | Tài liệu chính thức (Firebase, Vercel, Gemini, Google Maps) | **Tra khi chạy**, ghi `[DOC: web – <tên miền>, <tháng/năm>]` |

**Chưa có PRD hoặc User Stories:** dừng và báo PO; không thiết kế khi chưa có yêu cầu.

## 3. Bốn luật của skill

1. **Không sửa giai đoạn trước.** Thấy lỗi ở PRD, US hay màn hình thì ghi vào mục "Báo lại cho giai đoạn trước" trong `04-architecture/README.md`.
2. **Mọi thứ có chủ.** Mỗi collection, trường, endpoint truy về ít nhất một US hoặc NFR. Không có US dùng thì không thiết kế.
3. **Một nguồn sự thật.** Tên kiểu và trường chỉ định nghĩa trong `db-schema.md`; tên endpoint và mã lỗi chỉ trong `api-spec.md`. File khác tham chiếu, không chép lại.
4. **Bảo mật và chi phí mặc định.** Từ chối mặc định; secret chỉ ở server; mọi thao tác tốn tiền (Gemini, Places, email) qua API có xác thực, giới hạn lượt và log ([requirements-contract.md](./requirements-contract.md) §6).

## 4. Quy trình (SOP)

```mermaid
flowchart LR
    A["Step 1: Kiem tra dau vao + DEC"] --> B["Step 2: Solution - C4, ADR"]
    B --> C["Step 3: Data Model"]
    C --> D["Step 4: AI Contract"]
    D --> E["Step 5: API"]
    E --> F["Step 6: Doi chieu + toi da 3 cau hoi"]
```

- Thứ tự trên vì API dùng kiểu của Data Model và mã lỗi của AI Contract.
- **V1 sớm:** viết chi tiết cho story ở hai sprint code đầu (T3, T4); story "nếu kịp" chỉ cần tên collection và tên endpoint.
- **Hỏi từ bằng chứng:** chỉ hỏi khi lựa chọn làm đổi code và không suy ra được. Tối đa 3 câu, mỗi câu 2–4 phương án và một khuyến nghị. Câu trả lời của PO hoặc Tech Lead ghi vào `decision-log.md`.

## 5. Đối chiếu trước khi báo xong

| Kiểm tra | Phải khớp |
|---|---|
| US ↔ Data Model | Mọi thực thể trong mục "Thực thể" của US có collection; mọi collection có US |
| US ↔ API | Mọi thao tác ghi trong US có endpoint; mọi endpoint có US hoặc NFR |
| Quyền | Mỗi AC quyền của US khớp một dòng trong ma trận quyền (`db-schema.md`) và cột Quyền của endpoint |
| BR ↔ server | Mỗi BR có chỗ kiểm phía server (endpoint hoặc hàm dùng chung) |
| NFR ↔ kiến trúc | NFR-01, 06, 07, 08, 09, 12 có cơ chế cụ thể trong `software-architecture.md` |
| AI ↔ API | Mọi mã lỗi trong `ai-contract.md` có trong bảng mã lỗi của `api-spec.md` |
| DEC ↔ mọi file | Stack, nơi deploy, cấu trúc repo đúng DEC-04…DEC-08 |

## 6. Ranh giới

- Không viết code chạy được (chỉ khối `ts`, `json` minh hoạ kiểu và schema). Code thuộc GĐ4.
- Không đổi phạm vi, màn hình, AC. Cần đổi thì báo lại cho giai đoạn trước.
- Không ghim con số giới hạn, giá hay tên model từ trí nhớ.
- Giai đoạn xong khi Tech Lead và PO duyệt 4 file (`APPROVED`), hoặc phần thiếu được chấp nhận để trống kèm lý do.

## 7. Cách gọi skill

```text
Đọc AGENTS.md, 00-ai-harness/architecture-skill.md và module [tên module].
Đóng vai Tech Lead thực thi [Step X] để tạo/cập nhật 04-architecture/[tên file],
tuân thủ DEC trong decision-log.md và 4 luật của skill.
```

Ví dụ: "Thực thi Step 3, cập nhật `db-schema.md` cho US-COLLAB-03 (checklist realtime)."
