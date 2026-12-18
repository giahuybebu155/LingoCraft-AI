> **Liên kết ngữ cảnh:** [Release Skill](./release-skill.md) | [QA](./release-qa.md) | [Personas](../01-discovery/personas/) | [User Journey Map](../01-discovery/07-user-journey-map.md) | [PRD](../03-requirements/prd.md) | [Glossary](./glossary.md)

# Module: UAT (kiểm thử chấp nhận người dùng)

**Từ viết tắt trong file:** UAT, PO, US, AC, NFR, CSAT (Customer Satisfaction Score), DEF. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh đầu ra T5 **UAT**: `06-release/uat-plan.md` (AI viết) và `06-release/uat-result.md` (người tham gia và PO ghi).

## Mục tiêu

Chứng minh người dùng giống persona làm được việc chính trên bản deploy mà không cần nhóm hướng dẫn, và PO chấp nhận bản phát hành. Số liệu CSAT dùng lại cho đánh giá giá trị ở T6 (NFR-05, O3).

## 1. Kế hoạch: `06-release/uat-plan.md`

````markdown
## TL;DR                — bản kiểm, số người tham gia, thời gian, tiêu chí chấp nhận
## 1. Người tham gia     — mã UAT-Pn, gần persona nào (P1 sinh viên, P2 người đi làm), không ghi tên thật
## 2. Môi trường         — URL, commit, tài khoản demo đã tạo sẵn, thiết bị
## 3. Kịch bản           — bảng ở §2 module này
## 4. Tiêu chí chấp nhận — §3 module này
## 5. Phiếu khảo sát     — §4 module này
## 6. Lịch và vai trò    — ai điều phối, ai ghi chép (vai trò)
````

## 2. Viết kịch bản

- Mỗi kịch bản là **một việc người dùng muốn làm**, lấy từ To-be journey (`07-user-journey-map.md`) và câu "tôi muốn… để…" của story; không viết theo từng nút bấm.
- Mã `UAT-nn`, ghi story và AC phủ, mức **Must** (luồng chính của bản phát hành) hoặc **Should**.
- Mỗi kịch bản có: bối cảnh (một câu theo persona), nhiệm vụ, kết quả mong đợi (lấy từ AC), thời gian gợi ý.
- Phủ ít nhất: đăng ký + OTP + đăng nhập; tạo chuyến; lịch trình (AI hoặc nhập tay); mời thành viên; checklist realtime giữa hai người. Story "T5 nếu kịp" đã xong thì thêm.

| UAT | Persona | Nhiệm vụ | Story / AC | Mức | Kết quả mong đợi |
|---|---|---|---|---|---|
| UAT-01 | P1 | "Bạn vừa nghe về TrekMate, hãy tạo tài khoản và vào được trang chuyến của mình" | US-AUTH-02/03/01 | Must | Vào được USER-01 trong ≤ 3 phút |

## 3. Tiêu chí chấp nhận

- Mọi kịch bản **Must** đạt với ít nhất 80% người tham gia `[PROP]`, không có lỗi Critical/High mới.
- CSAT trung bình được ghi lại (mục tiêu NFR-05: ≥ 85%); chưa đạt thì ghi vào đánh giá giá trị, không chặn phát hành trừ khi PO quyết.
- PO ký một trong ba: **Chấp nhận** · **Chấp nhận có điều kiện** (liệt kê DEF phải sửa trước Production) · **Không chấp nhận** (lý do).

## 4. Phiếu khảo sát sau phiên

- 1 câu CSAT: "Bạn hài lòng với TrekMate ở mức nào?" thang 1–5; CSAT = % người chọn 4 hoặc 5.
- 3 câu mở: điều thích nhất, điều khó dùng nhất, có dùng cho chuyến đi thật không (vì sao).
- Không thu email, số điện thoại của người tham gia.

## 5. Kết quả: `06-release/uat-result.md`

| Cột | Ai ghi |
|---|---|
| UAT-nn × UAT-Pn: Đạt / Không đạt / Đạt có hỗ trợ, thời gian, ghi chú | Người ghi chép (vai trò) |
| Lỗi phát hiện → DEF-nn trong `defect-log.md` | Tester |
| CSAT từng người, trung bình, trích câu trả lời mở | Người ghi chép |
| Quyết định chấp nhận, ngày, điều kiện | PO |

AI được tổng hợp số liệu từ phiếu đã điền (tỷ lệ đạt, CSAT, nhóm ý kiến) nhưng **không tự điền** kết quả hay chữ ký.

## Kiểm tra trước khi báo xong

- [ ] Mọi story trong bản phát hành có ít nhất một kịch bản UAT phủ.
- [ ] Kịch bản viết theo việc người dùng, không lộ cách làm từng bước.
- [ ] Kết quả có quyết định của PO; lỗi mới đã vào Defect Log.
