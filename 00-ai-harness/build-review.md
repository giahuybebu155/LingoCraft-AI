> **Liên kết ngữ cảnh:** [Build Skill](./build-skill.md) | [Conventions](./build-conventions.md) | [Story](./build-story.md) | [PR template](../.github/pull_request_template.md) | [Glossary](./glossary.md)

# Module: Review (tự review, review PR)

**Từ viết tắt trong file:** PR, CI, AC, TC, US, BR, NFR, API, UI. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Đề cương T3 yêu cầu "Pull Request và code review". Module này là **checklist duy nhất** cho cả người mở PR (tự review) và người review.

## 1. Checklist review

### Đúng yêu cầu
- [ ] PR làm đúng một story; mọi AC trong mô tả PR có TC và kết quả.
- [ ] Không làm thêm ngoài phạm vi story; không sửa file không liên quan.
- [ ] Tên collection, trường, endpoint, mã lỗi khớp `04-architecture/`. Chỗ khác hợp đồng đã cập nhật tài liệu và đánh dấu `[PROP]`.

### Bảo mật (Luật 4)
- [ ] Không có secret, token, mật khẩu trong code, test, log, ảnh chụp.
- [ ] Endpoint mới có `auth` + `accountStatus` và kiểm quyền đúng cột Quyền của `api-spec.md` §3.
- [ ] Không tin trường quyền client gửi (`role`, `organizerId`, `memberIds`, `status`).
- [ ] Lỗi không lộ stack trace hoặc dữ liệu chuyến người khác (US-SETUP-02-AC04).
- [ ] Thao tác tốn tiền (Gemini, Places, email) có giới hạn lượt, timeout, log.

### Chất lượng code
- [ ] Theo [build-conventions.md](./build-conventions.md); không `any`, không mã màu hex, không `console.log` sót.
- [ ] Logic nghiệp vụ dùng chung nằm ở `packages/shared`, không chép ở FE và BE.
- [ ] Hàm, biến đặt tên rõ; comment ghi lý do và mã truy vết.
- [ ] Không có code chết, phụ thuộc thừa; thư viện mới có lý do trong PR.

### Test
- [ ] Test chạy xanh ở CI; không `skip`/`only`.
- [ ] Có test cho đường lỗi và quyền, không chỉ đường chính.

### UI (nếu có)
- [ ] Đủ trạng thái loading, empty, error, success; chữ đúng `prototype-screens.md`.
- [ ] Ảnh chụp 390 px và 1280 px trong PR; nút cao ≥ 44 px; điều hướng bàn phím được.

### Tài liệu
- [ ] `05-development/test-cases.md` và trạng thái story cập nhật; hợp đồng cập nhật nếu đổi; nhật ký AI có dòng mới ([build-docs.md](./build-docs.md)).

## 2. Người mở PR

- Điền đủ [PR template](../.github/pull_request_template.md), đánh dấu checklist đã tự kiểm.
- Ghi phần nào AI sinh, đã sửa gì sau khi đọc lại. Người mở PR chịu trách nhiệm như code tự viết.
- PR nhỏ: mục tiêu dưới 400 dòng thay đổi (không tính lockfile). Lớn hơn thì tách.

## 3. Người review

- Review trong vòng một ngày làm việc. Đọc mô tả PR và story trước, code sau.
- Chạy thử nhánh khi PR có UI hoặc đổi luồng đăng nhập, quyền.
- Nhận xét có tiền tố: **[chặn]** phải sửa trước merge (sai AC, lỗ hổng, test thiếu) · **[nên]** cải thiện, người mở PR quyết · **[hỏi]** cần giải thích.
- Đồng ý (Approve) khi không còn **[chặn]**. Người review hoặc Tech Lead squash merge.
- Ghi kết quả review đáng chú ý (lỗi AI hay mắc, cách sửa) vào `prompts-and-reviews.md` để dùng cho Retrospective T6.

## 4. Khi agent AI review PR

Agent đọc diff, story và module này; trả nhận xét theo tiền tố ở §3, mỗi nhận xét chỉ ra file và dòng. Agent **không** Approve hay merge thay người.
