> **Liên kết ngữ cảnh:** [Module Prototype](../../00-ai-harness/ui-ux-prototype.md) | [Prototype Screens](../prototype-screens.md) | [Design Tokens](../design-tokens-v2.md) | [User Journey Map](../../01-discovery/07-user-journey-map.md)

# Prototype bấm thử — TrekMate (T2)

**Từ viết tắt trong file:** T2 (Tuần 2), MVP, PO (Product Owner), AC (Acceptance Criteria). Nghĩa đầy đủ ở [glossary.md](../../00-ai-harness/glossary.md).

Bản HTML một file, dựng theo [ui-ux-prototype.md](../../00-ai-harness/ui-ux-prototype.md) ngày 15/12/2026. Dữ liệu là minh họa (chuyến "Hà Nội 4 ngày 3 đêm", nhóm An, Bình, Chi, Dũng theo `prototype-screens.md` §8.3).

## Cách mở

- Tải `index.html` về rồi mở bằng trình duyệt, hoặc mở bản xem trực tuyến: https://claude.ai/artifact/VXFFEWzXmw9YBmbgfgmnNv (người tạo cần bật chia sẻ cho nhóm).
- Thanh đen trên cùng là **công cụ review**, không thuộc sản phẩm: đổi vai trò (Organizer / Member), đổi trạng thái demo của màn đang xem, nhảy tới Screen ID bất kỳ.
- Thu nhỏ cửa sổ dưới 1024 px để xem bố cục mobile (thanh điều hướng dưới đáy).

## Luồng bấm được

```mermaid
flowchart LR
    A1["AUTH-01"] --> U1["USER-01"]
    A2["AUTH-02"] --> A3["AUTH-03"] --> U5["USER-05"] --> U1
    U1 --> U2["USER-02"] --> T1["TRIP-01"]
    T1 --> T2["TRIP-02"] --> T3["TRIP-03"] --> T4["TRIP-04 + TRIP-05"]
    T1 --> T7["TRIP-07"] --> U3["USER-03"] --> T1
    T1 --> T9["TRIP-09 + TRIP-10"]
```

| Screen ID | Trạng thái demo | Story |
|---|---|---|
| AUTH-01 | Mặc định, sai mật khẩu | US-AUTH-01 |
| AUTH-02 | Mặc định, email đã đăng ký | US-AUTH-02 |
| AUTH-03 | Mặc định, sai mã, hết hạn, sai 5 lần; đếm ngược gửi lại 60 giây | US-AUTH-03 |
| AUTH-05 | Bị khoá, hết phiên | US-AUTH-05 |
| USER-05 | Chọn sở thích, nhịp độ | US-AUTH-07 |
| USER-01 | Có chuyến, rỗng, lỗi tải | US-TRIP-01 |
| USER-02 | Mặc định, ngày về trước ngày đi | US-TRIP-02 |
| TRIP-01 | Có lịch, chưa có lịch, không thuộc chuyến; Organizer / Member | US-TRIP-03 |
| TRIP-02, TRIP-03 | Nhập yêu cầu, đang tạo, xem trước, lỗi AI, hết lượt; bấm nhiều lần chỉ trừ một lượt; Member không thấy nút tạo | US-PLAN-01 |
| TRIP-04, TRIP-05 | Có hoạt động, ngày rỗng; thêm hoạt động có kiểm lỗi; đổi thứ tự bằng nút lên / xuống; nhãn "Đã xác minh" / "Chưa có vị trí" | US-PLAN-02 |
| TRIP-07, USER-03 | Link + QR minh họa, thu hồi; lời mời hợp lệ, hết hạn, đã là thành viên | US-COLLAB-01 |
| TRIP-09, TRIP-10 | Có việc, rỗng; thêm việc; đổi trạng thái (Member chỉ đổi việc của mình); mô phỏng cập nhật realtime | US-COLLAB-03, US-COLLAB-04 |
| SYS-01 | 403, 404, mất mạng | US-SYSTEM-01 |

## Cố ý chưa vẽ

| Screen ID | Lý do |
|---|---|
| TRIP-06 Bản đồ, BUD-01…06 Ngân sách, ADMIN-01…04 | "T5 nếu kịp" theo DEC-03; trong bản chỉ có màn chờ ghi "Sau MVP" |
| USER-04 Hồ sơ, TRIP-08 Thành viên, AUTH-04, PUB-01 | Ngoài hai sprint code |
| Dialog xác nhận thay thế lịch (US-PLAN-01-AC06) | Chưa có chữ trong GĐ2; bản này áp dụng luôn |

## Chữ tạm cần GĐ2 chốt

Các chỗ có dấu `*` trong giao diện là chữ tạm, chưa có trong `prototype-screens.md`: gợi ý độ dài mật khẩu (AUTH-02), dòng liên hệ khi bị khoá (AUTH-05), thông báo lỗi AI và trừ lượt (TRIP-03), thông báo Member không tạo được lịch AI (TRIP-02).

## Ghi nhận xét

Dùng mẫu `prototype-screens.md` §8.5, ghi đúng Screen ID ở góc phải mỗi màn.
