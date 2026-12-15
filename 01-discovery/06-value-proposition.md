> **Liên kết ngữ cảnh:** [Skill Harness (SSOT)](../00-ai-harness/skill.md) | [PO Kit](../00-ai-harness/po-kit.md) | [Problem Statement](./02-problem-statement.md) | [Persona Student](./personas/persona-01-student.md) | [Persona Working Pro](./personas/persona-02-working-pro.md) | [Product Canvas](./04-product-canvas.md) | [User Journey Map](./07-user-journey-map.md) | [PRD](../03-requirements/prd.md) | [Decision Log](../00-ai-harness/decision-log.md)

# 06. Value Proposition Canvas (`TrekMate`)

**Từ viết tắt trong file:** P1 / P2 (Persona 01 Bạn An, Persona 02 Anh Tuấn), J / PA / G (Customer Job / Pain / Gain, kèm mã persona), F-Sn-nn (tính năng trong PRD), MVP, DEC-nn (quyết định đã chốt), T5 (Tuần 5). Nghĩa đầy đủ ở [glossary.md](../00-ai-harness/glossary.md).

## TL;DR

- **P1 Bạn An** (trưởng nhóm sinh viên, 4 người, 3,5 triệu/người) được đáp ứng tốt nhất ở hai việc: có lịch trình nhanh mà không bịa địa điểm, và chia việc nhóm không trôi tin nhắn. Nỗi đau tiền bạc (vượt ngân sách, đòi tiền) **chỉ được giải nếu kịp làm Scope 3 ở T5** (DEC-03).
- **P2 Anh Tuấn** (đi làm, đi ngắn ngày) được đáp ứng ở lịch nhanh, nhịp độ thư thả và checklist. Chia tiền với P2 là "tiện có", không phải lý do chọn sản phẩm.
- Tuyên bố giá trị chung: *"Lịch trình theo ngày có địa điểm thật trong 30 giây, và cả nhóm cùng chia việc trên một danh sách."* Phần chia tiền VietQR giữ trong tầm nhìn sản phẩm nhưng không hứa trong bản demo hai tuần code.

```mermaid
flowchart LR
    PA1["PA-P1-01 Mat 6-10h ghep lich"] --> F21["F-S2-01 Lich AI < 30s"]
    PA2["PA-P1-02 AI bia dia diem, nguoc duong"] --> F21
    PA2 -.-> F22["F-S2-02 Ban do, tuyen ngan nhat (T5 neu kip)"]
    PA3["PA-P1-03 Viec nhom troi tin nhan"] --> F23["F-S2-03 Checklist realtime"]
    PA4["PA-P1-04 Vuot ngan sach"] -.-> F31["F-S3-01/02 Han muc, canh bao (T5 neu kip)"]
    PA5["PA-P1-05 Ngai doi tien"] -.-> F33["F-S3-03 Quyet toan VietQR (T5 neu kip)"]
    PB2["PA-P2-02 Lich AI qua tai"] --> F12["F-S1-02 So thich, nhip do"]
    F12 --> F21
```

Nét liền: có trong hai tuần code (T3, T4). Nét đứt: "T5 nếu kịp" theo DEC-03.

## 1. Persona 01 — Bạn An (Sinh viên VKU, trưởng nhóm)

### 1.1 Customer Profile

| Mã | Customer Jobs (việc cần làm) | Nguồn |
|---|---|---|
| J-P1-01 | Lập lịch 4 ngày 3 đêm ở Hà Nội cho nhóm 4 người trong ngân sách 3,5 triệu/người | persona-01 §1, §2 |
| J-P1-02 | Sắp thứ tự điểm tham quan để không đi ngược đường | persona-01 §2 |
| J-P1-03 | Chia việc chuẩn bị cho 3 bạn và theo dõi ai đã làm xong | persona-01 §2 |
| J-P1-04 | Ghi chi tiêu thực tế và đòi lại tiền đã trả hộ | persona-01 §2, §4 |

| Mã | Pains (nỗi đau) | Mức | Nguồn |
|---|---|---|---|
| PA-P1-01 | Mất 6–10 giờ đọc review, ghép lịch trên nhiều công cụ | Cao | 02-problem-statement §1 |
| PA-P1-02 | Chatbot AI gợi ý địa điểm không có thật hoặc xếp lịch đi ngược đường | Cao | 02-problem-statement §1, persona-01 §4 |
| PA-P1-03 | Bàn việc trên Zalo bị trôi tin, quên đặt phòng, thuê xe | Trung bình | persona-01 §3 |
| PA-P1-04 | Không có hạn mức theo hạng mục, dễ tiêu quá tay ngày đầu | Cao | persona-01 §4 |
| PA-P1-05 | Ngại gửi bảng tính đòi tiền từng bạn cuối chuyến | Cao | persona-01 §4 |

| Mã | Gains (điều mong đạt) | Nguồn |
|---|---|---|
| G-P1-01 | Có lịch hoàn chỉnh trong chưa tới một phút | persona-01 §2 |
| G-P1-02 | Cả nhóm thấy cùng một danh sách việc, ai làm gì rõ ràng | persona-01 §2 |
| G-P1-03 | Biết ngay khi một hạng mục sắp vượt hạn mức | persona-01 §5 |
| G-P1-04 | Mỗi bạn nhận đúng số tiền phải chuyển, quét mã là xong | persona-01 §5 |

### 1.2 Value Map

| Products & Services | Pain Relievers | Gain Creators | Giải quyết |
|---|---|---|---|
| F-S2-01 Lịch trình AI có xem trước | Sinh lịch theo ngày trong < 30 giây (NFR-01) | Lịch có khung giờ, chi phí ước tính mỗi hoạt động | PA-P1-01, G-P1-01 |
| F-S2-01 + xác minh địa điểm (BR-11) | Địa điểm không tìm thấy trên Google Places bị gắn "Chưa có vị trí", không lên bản đồ | Người dùng biết chỗ nào cần kiểm lại | PA-P1-02 |
| F-S2-02 Bản đồ, tuyến ngắn nhất | Đề xuất thứ tự tham quan theo quãng đường ngắn nhất | Xem cả ngày trên một bản đồ | PA-P1-02, J-P1-02 |
| F-S2-03 Checklist nhóm realtime, mời bằng link/QR | Việc không trôi theo tin nhắn; thấy ngay ai nhận việc gì | Cả nhóm thấy thay đổi trong ≤ 5 giây (NFR-09) | PA-P1-03, G-P1-02 |
| F-S3-01, F-S3-02 Hạn mức 30-30-25-15, cảnh báo > 90% | Hạn mức tự chia theo hạng mục | Cảnh báo có chữ và số khi chạm ngưỡng (BR-02) | PA-P1-04, G-P1-03 |
| F-S3-03 Quyết toán, VietQR | Hệ thống tự tính ai chuyển cho ai bao nhiêu | Mã VietQR điền sẵn số tiền, nội dung | PA-P1-05, G-P1-04 |

### 1.3 Fit với bản MVP hai tuần code

| Pain / Gain | Tính năng | Mức đáp ứng | Lý do |
|---|---|---|---|
| PA-P1-01, G-P1-01 | F-S2-01 | **Đủ** | US-PLAN-01 trong Sprint 2 (T4) |
| PA-P1-02 | F-S2-01 + BR-11 | **Một phần** | Có xác minh địa điểm; tối ưu tuyến (US-PLAN-03) là "T5 nếu kịp" |
| PA-P1-03, G-P1-02 | F-S2-03 | **Đủ** | US-COLLAB-01/03/04 trong Sprint 2 |
| PA-P1-04, G-P1-03 | F-S3-01, F-S3-02 | **Chưa** | Chuyển sang "T5 nếu kịp" (DEC-03) |
| PA-P1-05, G-P1-04 | F-S3-03 | **Chưa** | Chuyển sang "T5 nếu kịp" (DEC-03) |

**Tuyên bố giá trị P1:** *"Bạn An có lịch 4 ngày cho cả nhóm trong 30 giây, biết địa điểm nào là thật, và giao việc cho 3 bạn trên một danh sách cả nhóm cùng thấy."*

## 2. Persona 02 — Anh Tuấn (Nhân viên văn phòng, đi ngắn ngày)

### 2.1 Customer Profile

| Mã | Loại | Nội dung | Nguồn |
|---|---|---|---|
| J-P2-01 | Job | Có kế hoạch 2N1Đ hoặc 3N2Đ cuối tuần trong vài phút | persona-02 §2 |
| J-P2-02 | Job | Để các bạn tự nhận việc thay vì phải nhắc | persona-02 §2 |
| PA-P2-01 | Pain | Không có 5–6 giờ rảnh để tra cứu | persona-02 §4 |
| PA-P2-02 | Pain | Lịch AI nhồi 7–8 điểm mỗi ngày, trái mục đích nghỉ ngơi | persona-02 §4 |
| PA-P2-03 | Pain | Gần ngày đi mới phát hiện chưa ai đặt xe, đặt chỗ | persona-02 §4 |
| PA-P2-04 | Pain | Muốn chi tiêu chung minh bạch, chia đều tự động | persona-02 §4 |
| G-P2-01 | Gain | 2–3 điểm chất lượng mỗi ngày, một quán cà phê, một nhà hàng bản địa | persona-02 §2 |
| G-P2-02 | Gain | Giờ giấc, thông tin địa điểm chính xác | persona-02 §2 |

### 2.2 Value Map và Fit

| Pain / Gain | Tính năng đáp ứng | Mức đáp ứng MVP | Ghi chú |
|---|---|---|---|
| PA-P2-01, J-P2-01 | F-S2-01 Lịch AI | **Đủ** | |
| PA-P2-02, G-P2-01 | F-S1-02 sở thích và nhịp độ "thư thả" (2–3 hoạt động/ngày, [ai-contract.md](../04-architecture/ai-contract.md) §3.2) | **Đủ** | US-AUTH-07 trong Sprint 1; nhịp độ cũng chọn được ở TRIP-02 |
| G-P2-02 | Xác minh địa điểm qua Places (BR-11) | **Một phần** | Có toạ độ thật; giờ mở cửa chưa lấy trong MVP `[PROP]` |
| PA-P2-03, J-P2-02 | F-S2-03 Checklist | **Đủ** | |
| PA-P2-04 | F-S3-02, F-S3-03 | **Chưa** | "T5 nếu kịp" |

**Tuyên bố giá trị P2:** *"Anh Tuấn có lịch cuối tuần nhịp độ thư thả chỉ với vài lựa chọn, và cả nhóm tự nhận việc trên một danh sách."*

## 3. Kết luận cho sản phẩm

- Hai việc có fit mạnh nhất cho cả hai persona là **lịch AI có xác minh địa điểm** và **checklist nhóm**: đúng phần nằm trong hai tuần code, nên bản demo T5 vẫn kể được câu chuyện giá trị trọn vẹn.
- Phần tiền bạc là nỗi đau mạnh nhất của P1 nhưng chưa có trong hai tuần code. Nếu T4 xong sớm, ưu tiên US-BUDGET-01/02/03 trước quyết toán (đã xếp ở [product-backlog.md](../03-requirements/product-backlog.md) §2).
- Khi thuyết trình, không hứa VietQR trong bản demo trừ khi đã làm xong.

## Bàn giao

- **User Journey Map** ([07-user-journey-map.md](./07-user-journey-map.md)) dùng mã PA-/G- ở đây.
- **GĐ5 Showcase:** bảng Fit §1.3, §2.2 là khung cho phần "đánh giá giá trị"; cập nhật cột Mức đáp ứng theo những gì thật sự đã release.
