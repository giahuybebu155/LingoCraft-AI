> **Liên kết ngữ cảnh:** [Build Skill](./build-skill.md) | [Story](./build-story.md) | [Test](./build-test.md) | [Nhật ký AI](./prompts-and-reviews.md) | [05-development](../05-development/README.md) | [Glossary](./glossary.md)

# Module: Docs (cập nhật tài liệu kỹ thuật)

**Từ viết tắt trong file:** PR, US, AC, TC, API, DEC-nn, T3–T6 (tuần theo đề cương). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Đề cương T4 yêu cầu "cập nhật tài liệu kỹ thuật"; T6 yêu cầu "hồ sơ SDLC" và "AI Skills Kit". Tài liệu cập nhật **trong cùng PR với code**, không dồn cuối kỳ.

## 1. Sau mỗi story

| Đổi gì trong code | Cập nhật file nào |
|---|---|
| Endpoint mới hoặc đổi input/output/lỗi | `04-architecture/api-spec.md` §3–§5 (chi tiết endpoint theo mẫu §4) |
| Collection, trường, index, Rules | `04-architecture/db-schema.md`, `firestore.indexes.json`, `firestore.rules` |
| Prompt, schema, kiểm tra đầu ra AI | `04-architecture/ai-contract.md` |
| Biến môi trường, dịch vụ, cách deploy | `04-architecture/software-architecture.md` §6–§7, `apps/*/.env.example`, `05-development/dev-setup.md` |
| TC mới, kết quả test | `05-development/test-cases.md` §2 |
| Trạng thái story | `05-development/README.md` bảng story |
| Quyết định mới của PO / Tech Lead | `00-ai-harness/decision-log.md` (DEC-nn tiếp theo) |
| Thuật ngữ, từ viết tắt mới | `00-ai-harness/glossary.md` |
| AI sinh code được review | `00-ai-harness/prompts-and-reviews.md` §4 (một dòng mỗi story) |

Sửa tài liệu giai đoạn trước (`03-requirements/`, `02-design-system/`) chỉ khi PO hoặc Tech Lead đồng ý; nếu không, ghi vào "Báo lại cho giai đoạn trước" của `05-development/README.md`.

## 2. Cuối mỗi sprint

- `05-development/test-cases.md` §3: tổng số TC, pass/fail, độ phủ AC của sprint.
- `05-development/README.md`: story `Done` / chuyển sprint, lý do; điểm thực tế đã xong (velocity) để PO cắt Sprint 2.
- Ghi chú cho Sprint Review: link PR, link bản deploy, demo những AC nào.

## 3. Dòng nhật ký AI mẫu

```markdown
| US-AUTH-02 Đăng ký | build-skill + build-story | "Làm US-AUTH-02 theo build-story.md…" | AI tự thêm trường `phone` không có trong db-schema; gửi OTP trước khi lưu user | Bỏ trường thừa; đổi thứ tự theo api-spec §4; thêm TC-AUTH-02-04 cho email trùng |
```

## 4. Kiểm tra trước khi báo xong

- [ ] Không còn chỗ nào trong `04-architecture/` mô tả khác code đã merge.
- [ ] Mọi file mới có "Liên kết ngữ cảnh" và dòng "Từ viết tắt trong file".
- [ ] Ghi vai trò, không ghi tên thành viên.
