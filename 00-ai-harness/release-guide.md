> **Liên kết ngữ cảnh:** [Release Skill](./release-skill.md) | [Prototype Screens](../02-design-system/prototype-screens.md) | [User Journey Map](../01-discovery/07-user-journey-map.md) | [Glossary](./glossary.md)

# Module: Hướng dẫn sử dụng

**Từ viết tắt trong file:** MVP, US, FAQ (Frequently Asked Questions), PO. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh đầu ra T5 **hướng dẫn sử dụng**: `06-release/user-guide.md` và ảnh trong `06-release/screenshots/`.

## Mục tiêu

Người dùng mới (persona P1, P2) làm được các việc chính mà không cần hỏi nhóm; giảng viên đọc là hiểu sản phẩm làm gì.

## 1. Cấu trúc

````markdown
# Hướng dẫn sử dụng TrekMate vX.Y.Z
## TrekMate là gì     — 3 câu, theo Product Vision
## Bắt đầu            — tạo tài khoản, xác minh email, đăng nhập
## <Việc 1>           — một mục cho mỗi việc chính, theo thứ tự hành trình To-be:
##                      tạo chuyến → lịch trình (AI, chỉnh tay) → mời bạn → chia việc → (ngân sách nếu có)
## Vai trò trong chuyến — Organizer làm được gì, thành viên làm được gì
## Câu hỏi thường gặp  — FAQ lấy từ câu hỏi trong UAT
## Khi gặp lỗi         — thông báo lỗi người dùng hay gặp và cách xử lý (theo api-spec §5 cột "FE xử lý")
````

## 2. Quy tắc viết

- Mỗi việc: một câu mục đích, các bước đánh số (≤ 7 bước), một ảnh chụp ở bước quan trọng, một dòng "Lưu ý" nếu có giới hạn (ví dụ số lượt AI mỗi ngày, tối đa 20 thành viên).
- Tên nút, tiêu đề màn hình viết **đúng chữ trên giao diện**, in đậm.
- Chỉ mô tả tính năng **có trong bản phát hành**; tính năng chưa có không nhắc, hoặc ghi trong FAQ "Chưa có".

## 3. Ảnh chụp tự động

- Chụp từ bản **Production** (hoặc Preview cùng commit) bằng script Playwright `scripts/screenshots.mjs` (tạo ở lần chạy module đầu tiên; Playwright đã có trong devDependencies hoặc cài khi cần), tài khoản và chuyến demo, ở 390 px (mobile) và 1280 px khi màn khác nhiều.
- Tên ảnh theo Screen ID: `screenshots/TRIP-04-mobile.png`.
- Ảnh không chứa email thật, số điện thoại, thông tin ngân hàng; dữ liệu demo đặt tên rõ là demo.
- Chạy lại script khi giao diện đổi để ảnh không lệch.

## Kiểm tra trước khi báo xong

- [ ] Mỗi kịch bản UAT Must có mục hướng dẫn tương ứng.
- [ ] Mọi ảnh có alt text mô tả màn hình.
- [ ] Một người chưa dùng TrekMate làm theo được (nhờ thành viên không code thử lại).
