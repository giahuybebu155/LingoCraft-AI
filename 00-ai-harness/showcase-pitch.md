> **Liên kết ngữ cảnh:** [Showcase Skill](./showcase-skill.md) | [SDLC](./showcase-sdlc.md) | [Value](./showcase-value.md) | [Kit](./showcase-kit.md) | [Retro](./showcase-retro.md) | [Glossary](./glossary.md)

# Module: Thuyết trình cuối kỳ

**Từ viết tắt trong file:** PO, SDLC, AI, UAT, Q&A (hỏi đáp). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh `07-showcase/presentation-outline.md` (dàn ý + lời nói gợi ý + phân vai) và bộ slide từ dàn ý đó.

## 1. Dàn ý mặc định

Thời lượng theo quy định của giảng viên `[TBD: tra đề cương]`; tỷ lệ dưới đây cho bài 15 phút.

| # | Phần | Thời gian | Nội dung | Nguồn |
|---|---|---|---|---|
| 1 | Vấn đề | 1,5 phút | Persona và nỗi đau, một con số | Problem Statement, personas |
| 2 | Giải pháp và giá trị | 1,5 phút | Vision, Value Proposition | `03-product-vision.md`, `06-value-proposition.md` |
| 3 | Demo | 4 phút | Kịch bản demo trong `sdlc-index.md` §3, trên Production | Bản phát hành |
| 4 | Quy trình Agile | 2 phút | Sprint, velocity, quyết định cắt phạm vi | `05-development/README.md`, DEC-03 |
| 5 | AI Skills Kit | 2,5 phút | Bản đồ skill, 1 ví dụ AI sai bị bắt | `ai-skills-kit.md` |
| 6 | Kết quả | 2 phút | Bảng mục tiêu ↔ kết quả (kể cả chỗ chưa đạt) | `value-evaluation.md` |
| 7 | Bài học, hướng tiếp | 1,5 phút | 3 bài học từ Retrospective | `retrospective.md` |

## 2. Quy tắc

- Mỗi slide một ý; số liệu trên slide giống hệt file nguồn.
- Demo trên bản Production với tài khoản demo đã tạo sẵn; có **video dự phòng** quay trước phòng mạng lỗi.
- Phân vai theo vai trò Scrum (PO nói phần 1–2, Developer demo, Scrum Master nói phần 4 và 7…); mỗi thành viên có phần nói.
- Chuẩn bị Q&A: 8–10 câu giảng viên có thể hỏi (vì sao chọn stack, bảo mật khoá AI, AI bịa địa điểm thì sao, cắt phạm vi thế nào, mỗi người làm gì), mỗi câu trả lời 2–3 câu kèm file chứng minh.

## 3. Slide

Làm slide từ dàn ý bằng công cụ nhóm chọn; dùng màu và chữ của `design-tokens-v2.md` cho đồng bộ với sản phẩm. Không đưa secret, email thật lên slide.

## Kiểm tra trước khi báo xong

- [ ] Tổng thời gian khớp quy định; đã tập ít nhất một lần có bấm giờ.
- [ ] Demo chạy được trên Production ngày trình bày; video dự phòng sẵn sàng.
- [ ] Mỗi số liệu trên slide có nguồn trong repo.
