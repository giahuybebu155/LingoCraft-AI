---
name: release-skill
version: 1.0.0
project: TrekMate (Smart Travel Planner)
team: Nhom F5 (VKU)
owner_role: Tester (QA) + Tech Lead + PO
phase: 05a - Verify & Release — Tuần 5
context_vault:
  - AGENTS.md
  - 00-ai-harness/decision-log.md
  - 00-ai-harness/release-qa.md
  - 00-ai-harness/release-uat.md
  - 00-ai-harness/release-deploy.md
  - 00-ai-harness/release-guide.md
  - 00-ai-harness/build-test.md
  - 03-requirements/prd.md
  - 03-requirements/user-stories/
  - 03-requirements/product-backlog.md
  - 04-architecture/software-architecture.md
  - 05-development/README.md
  - 05-development/test-cases.md
  - 01-discovery/personas/
  - 02-design-system/prototype-screens.md
---

> **Liên kết ngữ cảnh:** [Decision Log](./decision-log.md) | [QA](./release-qa.md) | [UAT](./release-uat.md) | [Deploy](./release-deploy.md) | [Guide](./release-guide.md) | [Build Skill](./build-skill.md) | [Showcase Skill](./showcase-skill.md) | [Glossary](./glossary.md)

# SKILL: QA & Release Agent (`release-skill.md`)

**Từ viết tắt trong file:** GĐ (giai đoạn), T5 (tuần 5 đề cương), QA (Quality Assurance), UAT (User Acceptance Testing), MVP, US, AC, TC, DEF (Defect), NFR, PR, PO. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

## 1. Mục đích

Skill hướng dẫn AI Agent sinh đủ **6 đầu ra của Tuần 5 (Verify & Release)** trong đề cương, từ code và test đã có của T3–T4. Agent không viết thêm tính năng; agent kiểm, ghi lỗi, chuẩn bị nghiệm thu, phát hành và viết hướng dẫn.

| # | Đầu ra đề cương T5 | Module | File trong `06-release/` |
|---|---|---|---|
| 1 | Báo cáo kiểm thử (test report) | [release-qa.md](./release-qa.md) | `test-report.md` |
| 2 | Defect Log | [release-qa.md](./release-qa.md) | `defect-log.md` |
| 3 | UAT | [release-uat.md](./release-uat.md) | `uat-plan.md`, `uat-result.md` |
| 4 | MVP đã deploy | [release-deploy.md](./release-deploy.md) | `deploy-checklist.md` |
| 5 | Release Notes | [release-deploy.md](./release-deploy.md) | `release-notes.md` |
| 6 | Hướng dẫn sử dụng | [release-guide.md](./release-guide.md) | `user-guide.md`, `screenshots/` |

Mục lục và trạng thái: [`06-release/README.md`](../06-release/README.md).

## 2. Đầu vào

| Cần gì | Lấy ở đâu | Dùng thế nào |
|---|---|---|
| Story đã làm, chưa làm | `05-development/README.md` bảng story; `product-backlog.md` §2 | Phạm vi phát hành và phạm vi kiểm |
| AC, TC, kết quả test tự động | `user-stories/*.md`, `05-development/test-cases.md`, CI trên `main` | Bảng phủ AC; số liệu test report |
| Lỗi đã thấy khi code | `05-development/test-cases.md` §4 | Chuyển thành DEF-nn |
| NFR và cách đo | `prd.md` §6, `software-architecture.md` §6 cột "Nơi kiểm" | Mục NFR trong test report |
| Persona, luồng chính | `01-discovery/personas/`, `07-user-journey-map.md`, `prototype-screens.md` | Kịch bản UAT, hướng dẫn |
| PR đã merge | GitHub (tiêu đề PR có mã US) | Release Notes |
| Cách deploy, biến môi trường | `software-architecture.md` §6–§7, `05-development/dev-setup.md` §6 | Deploy checklist |

**Chưa có `main` chạy được trên Vercel:** làm `release-deploy` Step 1 (deploy bản Preview) trước, vì QA và UAT phải chạy trên bản deploy, không chạy trên máy cá nhân.

## 3. Năm luật của skill

1. **Kiểm trên bản deploy, ghi theo phiên bản.** Mọi kết quả test, lỗi, UAT ghi URL, commit (7 ký tự đầu) và ngày.
2. **Số liệu thật, không ước đoán.** Số TC, pass/fail, thời gian phản hồi lấy từ CI, log, lần chạy thật. Chưa đo thì ghi `[TBD: đo ở …]`, không tự điền.
3. **Lỗi nào cũng truy được.** DEF-nn ghi AC hoặc NFR bị vi phạm, bước tái hiện, PR sửa, TC kiểm lại.
4. **Người dùng thật nghiệm thu.** AI viết kịch bản và biểu mẫu UAT; người tham gia và PO mới ghi kết quả, ký nhận. AI không tự điền "Đạt".
5. **Không lộ dữ liệu.** Ảnh chụp, log, Release Notes không chứa email thật, token, khoá API; tài khoản demo dùng `@example.test`.

## 4. Quy trình (SOP)

```mermaid
flowchart LR
    A["Step 1: Deploy Preview + chot pham vi"] --> B["Step 2: QA - chay test, test tay, Defect Log"]
    B --> C["Step 3: Sua loi muc Critical/High (build-story)"]
    C --> D["Step 4: UAT voi nguoi dung"]
    D --> E["Step 5: Deploy Production + Release Notes"]
    E --> F["Step 6: Huong dan su dung"]
```

| Step | Việc | Module | Ngày trong T5 (gợi ý) |
|---|---|---|---|
| 1 | Chốt story vào bản phát hành; deploy Preview | `release-deploy` §1 | Ngày 1 |
| 2 | Chạy toàn bộ test, test tay theo luồng, đo NFR, mở Defect Log | `release-qa` | Ngày 1–2 |
| 3 | Sửa lỗi Critical và High theo `build-story.md` (mỗi lỗi một PR ghi DEF-nn) | GĐ4 | Ngày 2–3 |
| 4 | UAT theo kịch bản, PO ký nhận | `release-uat` | Ngày 3–4 |
| 5 | Deploy Production, Release Notes `v1.0.0` | `release-deploy` §2–3 | Ngày 4 |
| 6 | Hướng dẫn sử dụng có ảnh chụp từ bản Production | `release-guide` | Ngày 4–5 |

Nửa đầu T5 có thể còn làm story "T5 nếu kịp" (DEC-03); dừng nhận story mới khi bắt đầu Step 2.

## 5. Tiêu chí phát hành (Release Criteria)

- [ ] Mọi story trong bản phát hành đạt DoD (`build-skill.md` §5).
- [ ] Không còn lỗi **Critical** hoặc **High** đang mở; lỗi Medium/Low còn mở được ghi ở Known Issues.
- [ ] CI xanh trên commit phát hành; test report có số liệu của commit đó.
- [ ] UAT: mọi kịch bản Must đạt, PO ký "Chấp nhận" hoặc "Chấp nhận có điều kiện".
- [ ] NFR-07 (secret) và NFR-08 (quyền) đã kiểm trên Production.

## 6. Ranh giới

- Không thêm tính năng trong QA/UAT. Yêu cầu mới ghi vào backlog "Sau MVP".
- Không đổi AC để lỗi "biến mất"; đổi AC cần PO đồng ý, ghi `decision-log.md`.
- Deploy Production và đổi biến môi trường Production do người có quyền làm; agent chỉ chuẩn bị checklist.

## 7. Cách gọi skill

```text
Đọc AGENTS.md, 00-ai-harness/release-skill.md và module [tên module].
Đóng vai [Tester / Tech Lead / PO] thực thi [Step X] để tạo/cập nhật 06-release/[tên file]
cho bản phát hành [vX.Y.Z, commit …, URL …]. Tuân thủ 5 luật của skill; số liệu chưa có ghi [TBD].
```

Ví dụ: "Thực thi Step 2, tạo `06-release/test-report.md` và `defect-log.md` cho commit `abc1234` trên Preview."
