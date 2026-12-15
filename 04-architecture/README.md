---
topic: 04 Architecture – Mục lục
status: DRAFT
sources: [00-ai-harness/architecture-skill.md, 00-ai-harness/decision-log.md]
updated: 15/12/2026
---

> **Liên kết ngữ cảnh:** [Architecture Skill](../00-ai-harness/architecture-skill.md) | [Software Architecture](./software-architecture.md) | [DB Schema](./db-schema.md) | [API Spec](./api-spec.md) | [AI Contract](./ai-contract.md) | [Decision Log](../00-ai-harness/decision-log.md)

# 04. Architecture — Mục lục

**Từ viết tắt trong file:** T2 (Tuần 2 Define & Design), GĐ (giai đoạn), API, AI, DB (database). Nghĩa đầy đủ ở [glossary.md](../00-ai-harness/glossary.md).

Kết quả chạy [architecture-skill.md](../00-ai-harness/architecture-skill.md) lần 1 (V1) ngày 15/12/2026, phủ hai đầu ra còn thiếu của T2 trong đề cương: **kiến trúc giải pháp** và **thiết kế database**, cùng hai file agent code cần (API, hợp đồng AI). Mọi file `DRAFT`, chờ Tech Lead và PO review.

```mermaid
flowchart LR
    PRD["03-requirements"] --> SA["software-architecture"]
    SA --> DB["db-schema"]
    DB --> AI["ai-contract"]
    DB --> API["api-spec"]
    AI --> API
    API --> CODE["apps/ (GD4 Vibe Code)"]
```

| File | Nội dung | Mức tin cậy | Khoảng trống lớn nhất |
|---|---|---|---|
| [software-architecture.md](./software-architecture.md) | C4, luồng chính, bảo mật, NFR, deploy, cấu trúc repo, ADR | trung bình | Giới hạn thời gian function Vercel `[TBD]`; dịch vụ SMTP |
| [db-schema.md](./db-schema.md) | 14 collection, kiểu TypeScript, index, ma trận quyền | trung bình | Phụ thuộc OPEN-01 (quyền trong chuyến) |
| [api-spec.md](./api-spec.md) | 31 dòng endpoint, middleware, mã lỗi, realtime | trung bình | Chi tiết endpoint T4–T5 bổ sung khi làm story |
| [ai-contract.md](./ai-contract.md) | Prompt, JSON Schema, xác minh Places, lỗi, 8 test | trung bình | Kiểm tra structured output của model khi tích hợp |

## Câu hỏi cho Tech Lead / PO

1. **ADR-03:** mọi thao tác ghi đi qua API, client chỉ đọc Firestore. Đồng ý? (Khuyến nghị: đồng ý, để quy tắc nghiệp vụ nằm một chỗ.)
2. **ADR-04:** OTP tự làm và gửi qua SMTP. Dùng Gmail mật khẩu ứng dụng hay một dịch vụ gửi mail giao dịch? (Khuyến nghị: Gmail cho MVP vì miễn phí, đổi được qua biến môi trường.)
3. **R-A1:** chấp nhận tài khoản bị khoá còn đọc realtime được tới khi token cũ hết hạn? (Khuyến nghị: chấp nhận cho MVP.)

## Báo lại cho giai đoạn trước

Xem [software-architecture.md](./software-architecture.md) mục "Báo lại cho giai đoạn trước".
