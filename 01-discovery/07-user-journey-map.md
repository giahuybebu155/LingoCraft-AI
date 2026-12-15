> **Liên kết ngữ cảnh:** [Skill Harness (SSOT)](../00-ai-harness/skill.md) | [PO Kit](../00-ai-harness/po-kit.md) | [Value Proposition](./06-value-proposition.md) | [Persona Student](./personas/persona-01-student.md) | [Product Canvas](./04-product-canvas.md) | [Prototype Screens](../02-design-system/prototype-screens.md) | [Product Backlog](../03-requirements/product-backlog.md) | [Decision Log](../00-ai-harness/decision-log.md)

# 07. User Journey Map (`TrekMate`)

**Từ viết tắt trong file:** P1 (Persona 01 Bạn An), As-is / To-be (hành trình hiện tại / với TrekMate), PA-P1-nn (mã nỗi đau ở [06-value-proposition.md](./06-value-proposition.md)), US (User Story), NFR, MVP, T5 (Tuần 5). Nghĩa đầy đủ ở [glossary.md](../00-ai-harness/glossary.md).

## TL;DR

- Hành trình của **P1 Bạn An** lập chuyến Hà Nội 4N3Đ cho nhóm 4 người, qua 5 giai đoạn: Lên ý tưởng → Lập lịch → Rủ nhóm và chia việc → Trong chuyến → Sau chuyến.
- **As-is:** cảm xúc thấp nhất ở "Lập lịch" (mất 6–10 giờ, sợ AI bịa) và "Sau chuyến" (ngại đòi tiền).
- **To-be với MVP hai tuần code:** "Lập lịch" và "Rủ nhóm, chia việc" tăng rõ; "Trong chuyến" và "Sau chuyến" chỉ cải thiện nếu kịp làm Scope 3 ở T5, nên bản đồ hành trình ghi "Sau MVP" thay vì vẽ như đã có.
- Ba khoảnh khắc quyết định (Moment of truth): kết quả AI đầu tiên, lời mời nhóm đầu tiên, lần đầu cả nhóm thấy checklist thay đổi.

## 1. Hành trình hiện tại (As-is)

```mermaid
journey
    title P1 Ban An - Hien tai: ghep 4-6 cong cu
    section Len y tuong
      Ban voi nhom tren Zalo di dau, bao nhieu tien: 3: Ban An, Nhom ban
    section Lap lich
      Xem TikTok, doc review, ghi Google Docs: 2: Ban An
      Hoi chatbot AI, phat hien dia diem khong co that: 1: Ban An
      Tu sap thu tu tren Google Maps: 2: Ban An
    section Ru nhom va chia viec
      Giao viec trong nhom chat, tin nhan troi: 2: Ban An, Nhom ban
    section Trong chuyen
      Ghi chi tieu vao so tay, Excel: 2: Ban An
    section Sau chuyen
      Tinh tay, gui bang tinh doi tien tung ban: 1: Ban An
```

| Giai đoạn | Hành động | Điểm chạm | Suy nghĩ | Cảm xúc | Pain | Cơ hội |
|---|---|---|---|---|---|---|
| Lên ý tưởng | Bàn điểm đến, ngân sách | Zalo | "Mỗi người một ý" | 3 | — | Một nơi lưu thông tin chuyến |
| Lập lịch | Đọc review, hỏi chatbot, xếp tay | TikTok, ChatGPT, Google Maps, Docs | "Mất cả buổi tối mà vẫn không chắc" | 1–2 | PA-P1-01, PA-P1-02 | Lịch AI có xác minh địa điểm |
| Rủ nhóm, chia việc | Nhắn từng người | Zalo | "Ai đã đặt phòng chưa?" | 2 | PA-P1-03 | Checklist chung, mời bằng link |
| Trong chuyến | Trả hộ, ghi sổ | Sổ tay, Excel, app ngân hàng | "Hình như tiêu hơi nhiều" | 2 | PA-P1-04 | Hạn mức, cảnh báo |
| Sau chuyến | Tính chênh lệch, đòi tiền | Excel, Zalo | "Ngại quá" | 1 | PA-P1-05 | Quyết toán tự động, VietQR |

## 2. Hành trình với TrekMate MVP (To-be)

```mermaid
journey
    title P1 Ban An - Voi TrekMate MVP (T3-T4)
    section Len y tuong
      Dang ky, xac minh OTP, chon so thich: 4: Ban An
      Tao chuyen Ha Noi 4 ngay, 4 nguoi: 4: Ban An
    section Lap lich
      Nhap yeu cau, AI tra lich trong duoi 30 giay: 5: Ban An
      Xem dia diem nao chua co vi tri, sua tay: 4: Ban An
      Ap dung va chinh timeline theo ngay: 4: Ban An
    section Ru nhom va chia viec
      Gui link moi vao nhom Zalo: 5: Ban An
      Ca nhom nhan viec tren checklist realtime: 5: Ban An, Nhom ban
    section Trong chuyen
      Xem lich trinh hom nay tren dien thoai: 4: Ban An, Nhom ban
      Ghi chi tieu - Sau MVP, T5 neu kip: 2: Ban An
    section Sau chuyen
      Quyet toan VietQR - Sau MVP, T5 neu kip: 1: Ban An
```

| Giai đoạn | Hành động | Màn hình | User Story | Cảm xúc | Pain được giải | Trạng thái |
|---|---|---|---|---|---|---|
| Lên ý tưởng | Đăng ký, OTP, sở thích, tạo chuyến | AUTH-02, AUTH-03, USER-05, USER-02 | US-AUTH-02/03/07, US-TRIP-02 | 4 | — | MVP (T3, T4) |
| Lập lịch | Tạo lịch AI, xem trước, áp dụng, chỉnh tay | TRIP-02, TRIP-03, TRIP-04, TRIP-05 | US-PLAN-01, US-PLAN-02 | 4–5 | PA-P1-01, PA-P1-02 (một phần) | MVP (T4) |
| Lập lịch | Xem bản đồ, tối ưu tuyến | TRIP-06 | US-PLAN-03 | — | PA-P1-02 (phần còn lại) | T5 nếu kịp |
| Rủ nhóm, chia việc | Tạo link/QR, bạn tham gia, giao và cập nhật task | TRIP-07, USER-03, TRIP-09, TRIP-10 | US-COLLAB-01/03/04 | 5 | PA-P1-03 | MVP (T4) |
| Trong chuyến | Xem lịch hôm nay | TRIP-04 | US-PLAN-02 | 4 | — | MVP (T4) |
| Trong chuyến | Ghi chi, xem cảnh báo | BUD-01…04 | US-BUDGET-01/02/03 | — | PA-P1-04 | T5 nếu kịp |
| Sau chuyến | Quyết toán, VietQR | BUD-05, BUD-06 | US-BUDGET-04/05 | — | PA-P1-05 | T5 nếu kịp |

## 3. Moment of truth

| # | Khoảnh khắc | Vì sao quyết định | Chỉ số đo | Nguồn |
|---|---|---|---|---|
| MOT-1 | Kết quả AI đầu tiên hiện ra | Chậm quá 30 giây hoặc có địa điểm bịa thì người dùng quay về Google Maps | NFR-01 (p95 < 30 giây), NFR-03 (100% marker có toạ độ Places) | 02-problem-statement §2.2 |
| MOT-2 | Bạn trong nhóm bấm link mời | Phải đăng nhập rồi vào đúng chuyến, không lạc | Tỷ lệ mời thành công (US-COLLAB-01-AC) | persona-01 §3 |
| MOT-3 | Lần đầu cả nhóm thấy checklist thay đổi | Nếu phải tải lại trang, nhóm quay về nhắn Zalo | NFR-09 (≤ 5 giây) | persona-01 §3 |

## 4. Ghi chú cho thiết kế và kiểm thử

- Kịch bản UAT ở T5 nên đi theo đúng bảng To-be §2, mỗi dòng MVP là một bước UAT có người dùng thật đóng vai P1 và nhóm bạn.
- Hành trình P2 (Anh Tuấn) giống P1 ở các giai đoạn đầu, khác ở chỗ chọn nhịp độ "thư thả"; không vẽ riêng trong V1 `[PROP]`.

## Bàn giao

- **GĐ2 Prototype:** luồng bấm thử đi theo các dòng "MVP" của §2.
- **GĐ5:** §3 là các số liệu cần đo trong báo cáo đánh giá giá trị; §2 là khung kịch bản UAT.
