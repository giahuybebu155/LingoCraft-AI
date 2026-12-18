> **Liên kết ngữ cảnh:** [Release Skill](./release-skill.md) | [Build Test](./build-test.md) | [Test Cases](../05-development/test-cases.md) | [PRD §6 NFR](../03-requirements/prd.md) | [Glossary](./glossary.md)

# Module: QA (báo cáo kiểm thử + Defect Log)

**Từ viết tắt trong file:** QA, TC, AC, US, NFR, DEF, CI, PR. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh hai đầu ra T5: **`06-release/test-report.md`** và **`06-release/defect-log.md`**.

## Mục tiêu

Giảng viên và PO đọc một trang là biết: đã kiểm gì, kết quả ra sao, còn lỗi gì, có đủ điều kiện phát hành không.

## 1. Chuẩn bị

1. Chốt **phiên bản kiểm**: URL Preview, commit, ngày. Mọi số liệu gắn với phiên bản này.
2. Lấy danh sách story trong bản phát hành từ `05-development/README.md` (trạng thái `Done`).
3. Lấy bảng TC từ `05-development/test-cases.md` §2; story nào thiếu TC thì viết thêm theo `build-test.md` §2 trước khi kiểm.

## 2. Chạy kiểm thử

| Loại | Cách chạy | Ghi gì |
|---|---|---|
| Tự động | `npm test`, `npm run test:emulator` ở commit phát hành (hoặc lấy kết quả CI của commit đó) | Số test, pass, fail theo package |
| Test tay theo luồng | Đi các luồng FLOW-xx trong `prototype-screens.md` trên Preview, ở 390 px và 1280 px | Mỗi bước Đạt / Không đạt, ảnh khi lỗi |
| Quyền và bảo mật | Gọi API không token, token user vào API Admin, người ngoài vào chuyến; tìm khoá trong bundle | Kết quả cho NFR-07, NFR-08 |
| NFR đo được | Theo cột "Nơi kiểm" của `software-architecture.md` §6 (ví dụ thời gian sinh lịch AI từ log NFR-12) | Giá trị đo, số mẫu, cách đo |
| Trình duyệt | Chrome và Safari mobile (hoặc giả lập) | Lỗi riêng trình duyệt |

## 3. Đầu ra: `06-release/test-report.md`

````markdown
## TL;DR            — phiên bản, kết luận: Đủ / Chưa đủ điều kiện phát hành, lý do một dòng
## 1. Phạm vi        — story trong bản phát hành; story không kiểm và lý do
## 2. Môi trường     — URL, commit, trình duyệt, thiết bị, ngày, vai trò người kiểm
## 3. Kết quả tự động — bảng package | số test | pass | fail; link CI
## 4. Phủ AC         — bảng US | số AC | AC có TC | AC đạt; tổng % AC đạt
## 5. Test tay theo luồng — FLOW | bước | kết quả | DEF liên quan
## 6. NFR            — NFR | ngưỡng | giá trị đo | cách đo | Đạt?
## 7. Lỗi            — tổng theo mức độ, mở / đã sửa; link defect-log.md
## 8. Kết luận và đề xuất
````

## 4. Đầu ra: `06-release/defect-log.md`

| Cột | Quy tắc |
|---|---|
| ID | `DEF-nn`, tăng dần, không dùng lại |
| Tiêu đề | Hành vi sai, một dòng |
| Truy về | `US-…-ACnn` hoặc `NFR-nn` bị vi phạm |
| Mức độ | **Critical**: mất dữ liệu, lộ dữ liệu/secret, không đăng nhập được, sập luồng chính · **High**: luồng chính sai, không có cách vượt · **Medium**: sai nhưng có cách vượt · **Low**: giao diện, chữ |
| Môi trường | URL, commit, trình duyệt, kích thước |
| Bước tái hiện | Đánh số, kèm dữ liệu dùng (tài khoản `@example.test`) |
| Kết quả mong đợi / thực tế | Mong đợi lấy từ AC |
| Trạng thái | `Open` → `In progress` → `Fixed` (có PR) → `Verified` (TC kiểm lại đạt) · hoặc `Won't fix` (PO đồng ý, ghi lý do) |
| PR sửa, TC kiểm lại | Link PR; mã TC mới hoặc có sẵn |
| Người phát hiện | Vai trò |

Lỗi sửa xong phải có TC tự động nếu tự động được, để lỗi không quay lại.

## Kiểm tra trước khi báo xong

- [ ] Test report ghi đúng commit, mọi số liệu có nguồn (CI, log, lần chạy).
- [ ] Mọi DEF có Truy về, Mức độ, bước tái hiện.
- [ ] Không còn DEF Critical/High `Open`, hoặc kết luận ghi "Chưa đủ điều kiện".
- [ ] `05-development/test-cases.md` §4 đã chuyển hết sang Defect Log.
