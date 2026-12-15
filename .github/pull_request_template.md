<!-- Một story một PR. Checklist đầy đủ: 00-ai-harness/build-review.md -->

## Story

US-…: <tên story> — Sprint <n>
Liên kết: `03-requirements/user-stories/<file>.md`

## Thay đổi

-

## AC ↔ Test case

| AC | Test case | Loại | Kết quả |
|---|---|---|---|
| US-…-AC01 | TC-… | Integration / Component / Tay | ✅ / ❌ |

Tóm tắt chạy máy: `npm run lint && npm run typecheck && npm test && npm run build` → <số test> pass.

## Ảnh chụp (nếu có UI)

| 390 px | 1280 px |
|---|---|
| | |

## Phần AI sinh và đã kiểm gì

- Công cụ, skill/module đã dùng:
- Đã sửa gì sau khi đọc lại:

## Đổi hợp đồng / tài liệu

- [ ] Không đổi `04-architecture/`
- [ ] Có đổi (ghi file và mục, đánh dấu `[PROP]` cho Tech Lead duyệt):

## Tự review (build-review.md §1)

- [ ] Đúng một story, đủ AC, không làm thêm ngoài phạm vi
- [ ] Không secret trong code, log, bundle; quyền kiểm ở server; mã lỗi đúng `api-spec.md` §5
- [ ] Test cho đường lỗi và quyền; không `skip`/`only`
- [ ] UI đủ trạng thái, chữ đúng `prototype-screens.md` (nếu có UI)
- [ ] Cập nhật `05-development/test-cases.md`, trạng thái story, nhật ký AI

## Cách test lại

1.
