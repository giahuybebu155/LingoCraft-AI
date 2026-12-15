> **Liên kết ngữ cảnh:** [UI/UX Skill](./ui-ux-skill.md) | [Prototype Screens](../02-design-system/prototype-screens.md) | [Design Tokens](../02-design-system/design-tokens-v2.md) | [Component Library](../02-design-system/component-library-v2.md) | [User Journey Map](../01-discovery/07-user-journey-map.md) | [Glossary](./glossary.md)

# Module: Prototype bấm thử (Clickable Prototype)

**Từ viết tắt trong file:** GĐ (giai đoạn), PO (Product Owner), UI / UX, HTML / CSS / JS, AC (Acceptance Criteria), MVP, T2 (Tuần 2). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module dựng đầu ra "Prototype UI/UX" của T2: một bản HTML tĩnh bấm được, đi qua các Screen ID của luồng chính, dùng đúng design token. Không phải code sản phẩm.

## Mục tiêu

PO và nhóm bấm thử luồng chính trên điện thoại và máy tính, phát hiện chỗ thiếu màn hình, thiếu trạng thái, chữ khó hiểu **trước** khi viết React. Giảng viên mở được bằng trình duyệt, không cần cài gì.

## Đầu vào

- `02-design-system/prototype-screens.md`: §3.3 bảng Screen ID, §4.4 quy ước bản mẫu, §5 đặc tả từng màn, §8.1 danh sách frame review, §8.3 dữ liệu minh họa.
- `02-design-system/design-tokens-v2.md` (màu, chữ, khoảng cách, bo góc, chiều cao tối thiểu 44 px).
- `01-discovery/07-user-journey-map.md` §2: dòng "MVP" là luồng phải bấm được.
- `03-requirements/product-backlog.md` §2: story trong hai sprint code.

## Đầu ra: `02-design-system/prototype/`

```text
02-design-system/prototype/
  index.html     một file tự chứa: CSS token, các màn, JS điều hướng
  README.md      cách mở, danh sách Screen ID có trong bản, trạng thái demo, việc chưa làm
```

## Quy tắc

1. **Một file, không thư viện ngoài.** HTML + CSS + JS thuần, mở trực tiếp bằng trình duyệt hoặc xem qua artifact; không cần build, không gọi mạng.
2. **Token là biến CSS** đặt tên theo `design-tokens-v2.md` (`--color-brand-primary`, `--space-4`, `--radius-card`…). Không viết mã màu ngoài khối biến.
3. **Mỗi màn hình là một `<section data-screen="TRIP-04">`**, điều hướng bằng hash (`#TRIP-04`). Góc màn có nhãn Screen ID để người review ghi nhận xét đúng chỗ (§4.4 prototype-screens).
4. **Chỉ luồng MVP.** Màn của story "T5 nếu kịp" (bản đồ, ngân sách, Admin) chỉ có một màn chờ ghi "Sau MVP" nếu luồng dẫn tới đó; không vẽ chi tiết.
5. **Trạng thái quan trọng phải bấm ra được** bằng thanh "Trạng thái demo": rỗng, lỗi, đang tải, không có quyền, theo §8.1 và §8.3 prototype-screens. Không làm nút giả bấm mà không phản hồi.
6. **Chữ người dùng thấy** lấy từ `prototype-screens.md`; chỗ chưa có thì viết chữ tạm và đánh dấu `*` trong README để GĐ2 chốt.
7. **Dữ liệu minh họa** theo §8.3 (chuyến "Hà Nội 4 ngày 3 đêm", An, Bình, Chi, Dũng) và ghi rõ là minh họa.
8. **Mobile-first:** khung 390 px trên điện thoại; từ 1024 px hiện bố cục hai cột theo `ui-ux-skill.md` §2.
9. **Truy cập:** nút cao ≥ 44 px, có focus nhìn thấy, trạng thái có chữ chứ không chỉ màu, tôn trọng `prefers-reduced-motion`.

## Kiểm tra trước khi xong

- [ ] Mọi dòng "MVP" của bảng To-be trong `07-user-journey-map.md` bấm đi được từ đầu đến cuối.
- [ ] Mỗi Screen ID trong bản có nhãn và có ít nhất trạng thái Default; các trạng thái ở §8.1 có trong thanh demo.
- [ ] Không có mã màu, cỡ chữ nằm ngoài khối biến token.
- [ ] README liệt kê Screen ID có, Screen ID cố ý bỏ qua và lý do.
- [ ] Kiểm tra ở 390 px và 1280 px.

## Bàn giao

- **PO review:** ghi nhận xét theo mẫu §8.5 prototype-screens, gắn Screen ID.
- **GĐ4:** prototype là tham chiếu bố cục và luồng; code React làm lại theo component library, không chép HTML.
