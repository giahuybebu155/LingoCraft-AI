# Đóng góp vào TrekMate

**Từ viết tắt trong file:** PR (Pull Request), CI (Continuous Integration), US (User Story), AC (Acceptance Criteria). Nghĩa đầy đủ ở [glossary.md](./00-ai-harness/glossary.md).

Repo dùng chung cho tài liệu và code. Mọi quy tắc nằm trong `00-ai-harness/`; file này chỉ tóm tắt cho người mới.

1. **Cài đặt:** làm theo [05-development/dev-setup.md](./05-development/dev-setup.md).
2. **Nhận việc:** lấy story `Ready` theo [product-backlog.md](./03-requirements/product-backlog.md) §2, ghi vào bảng ở [05-development/README.md](./05-development/README.md).
3. **Làm story:** theo [build-story.md](./00-ai-harness/build-story.md); quy ước code ở [build-conventions.md](./00-ai-harness/build-conventions.md). Dùng AI thì gọi skill theo [build-skill.md](./00-ai-harness/build-skill.md) §7.
4. **Nhánh và commit:** `feat/<us-id>-<mô-tả>`; Conventional Commits, ví dụ `feat(api): đăng ký tài khoản (US-AUTH-02)`.
5. **Trước khi mở PR:** `npm run lint && npm run typecheck && npm test && npm run build` xanh.
6. **PR:** điền template, gắn người review. Checklist review ở [build-review.md](./00-ai-harness/build-review.md). Squash merge khi CI xanh và có người đồng ý.
7. **Tài liệu:** cập nhật trong cùng PR theo [build-docs.md](./00-ai-harness/build-docs.md).

Không commit file `.env`, khoá API, mật khẩu. Thấy secret lỡ commit thì báo Tech Lead để đổi khoá ngay.
