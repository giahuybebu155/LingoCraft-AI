---
name: showcase-skill
version: 1.0.0
project: TrekMate (Smart Travel Planner)
team: Nhom F5 (VKU)
owner_role: PO + Scrum Master
phase: 05b - Validate & Showcase — Tuần 6
context_vault:
  - AGENTS.md
  - 00-ai-harness/decision-log.md
  - 00-ai-harness/showcase-sdlc.md
  - 00-ai-harness/showcase-value.md
  - 00-ai-harness/showcase-kit.md
  - 00-ai-harness/showcase-pitch.md
  - 00-ai-harness/showcase-retro.md
  - 00-ai-harness/prompts-and-reviews.md
  - 01-discovery/03-product-vision.md
  - 03-requirements/prd.md
  - 05-development/README.md
  - 06-release/
---

> **Liên kết ngữ cảnh:** [Decision Log](./decision-log.md) | [SDLC](./showcase-sdlc.md) | [Value](./showcase-value.md) | [Kit](./showcase-kit.md) | [Pitch](./showcase-pitch.md) | [Retro](./showcase-retro.md) | [Release Skill](./release-skill.md) | [Glossary](./glossary.md)

# SKILL: Showcase Agent (`showcase-skill.md`)

**Từ viết tắt trong file:** GĐ, T6 (tuần 6 đề cương), SDLC (Software Development Life Cycle), OKR, KPI, NFR, CSAT, UAT, PO. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

## 1. Mục đích

Skill hướng dẫn AI Agent sinh đủ **6 đầu ra của Tuần 6 (Validate & Showcase)** trong đề cương, chỉ từ những gì nhóm **đã làm và đã ghi lại** ở T1–T5. Đây là bước tổng hợp và chứng minh, không tạo nội dung mới.

| # | Đầu ra đề cương T6 | Module | File trong `07-showcase/` |
|---|---|---|---|
| 1 | Sản phẩm hoàn chỉnh | [showcase-sdlc.md](./showcase-sdlc.md) §3 | Mục "Sản phẩm" trong `sdlc-index.md` (URL Production, tài khoản demo, Release Notes) |
| 2 | Hồ sơ SDLC | [showcase-sdlc.md](./showcase-sdlc.md) | `sdlc-index.md` |
| 3 | AI Skills Kit | [showcase-kit.md](./showcase-kit.md) | `ai-skills-kit.md` |
| 4 | Đánh giá giá trị | [showcase-value.md](./showcase-value.md) | `value-evaluation.md` |
| 5 | Thuyết trình cuối kỳ | [showcase-pitch.md](./showcase-pitch.md) | `presentation-outline.md`, slide |
| 6 | Team Retrospective | [showcase-retro.md](./showcase-retro.md) | `retrospective.md` |

Mục lục: [`07-showcase/README.md`](../07-showcase/README.md).

## 2. Đầu vào

| Cần gì | Lấy ở đâu |
|---|---|
| Tài liệu từng giai đoạn | `01-discovery/` … `06-release/` |
| Mục tiêu, chỉ số cam kết | `01-discovery/03-product-vision.md` §3 (O1–O4), `03-requirements/prd.md` §6 (NFR) |
| Số liệu thật | `06-release/test-report.md` (NFR đo được), `uat-result.md` (CSAT), log API (NFR-12), hoá đơn/bảng chi phí dịch vụ (NFR-06) |
| Velocity, story đã xong | `05-development/README.md` §2–§3, GitHub PR |
| Cách nhóm dùng AI | `00-ai-harness/*-skill.md`, `prompts-and-reviews.md`, `decision-log.md` |
| Quyết định và thay đổi phạm vi | `decision-log.md` (DEC-nn) |

**T5 chưa xong** (chưa có test report, UAT, Production): làm `showcase-sdlc` và `showcase-kit` trước; `showcase-value` ghi `[TBD]` cho số liệu chưa có.

## 3. Bốn luật của skill

1. **Chỉ tổng hợp cái đã có.** Mỗi khẳng định trỏ tới file, PR hoặc số liệu. Không có nguồn thì không viết, hoặc ghi `[TBD]`.
2. **Trung thực về chỗ chưa đạt.** Chỉ số không đạt ghi rõ, kèm nguyên nhân và bài học; không làm tròn, không đổi mục tiêu sau khi đo.
3. **Ghi vai trò, không ghi tên** trong tài liệu repo (Retrospective, Skills Kit). Tên thành viên chỉ ở slide nếu nhóm muốn.
4. **Một nguồn sự thật.** File showcase trỏ tới tài liệu gốc, không chép lại nội dung dài; số liệu chép lại phải ghi nguồn và ngày.

## 4. Quy trình (SOP)

```mermaid
flowchart LR
    A["Step 1: SDLC index + san pham"] --> B["Step 2: Danh gia gia tri"]
    B --> C["Step 3: AI Skills Kit"]
    C --> D["Step 4: Retrospective (ca nhom hop)"]
    D --> E["Step 5: Thuyet trinh"]
```

- Step 4 cần buổi họp của cả nhóm; AI chuẩn bị số liệu và mẫu trước, ghi kết quả sau.
- Step 5 làm cuối vì dùng số liệu và bài học của các bước trước.

## 5. Ranh giới

- Không sửa tài liệu giai đoạn trước để "đẹp" số liệu; lỗi phát hiện ghi ở mục "Bài học" của Retrospective.
- Không đăng tài liệu, slide ra ngoài repo khi nhóm chưa đồng ý.
- Giai đoạn xong khi đủ 6 đầu ra và PO, Scrum Master duyệt.

## 6. Cách gọi skill

```text
Đọc AGENTS.md, 00-ai-harness/showcase-skill.md và module [tên module].
Đóng vai [PO / Scrum Master] thực thi [Step X] để tạo/cập nhật 07-showcase/[tên file].
Mọi khẳng định có nguồn; số liệu chưa có ghi [TBD]. Tuân thủ 4 luật của skill.
```
