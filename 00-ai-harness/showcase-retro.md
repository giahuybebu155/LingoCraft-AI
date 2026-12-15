> **Liên kết ngữ cảnh:** [Showcase Skill](./showcase-skill.md) | [05-development](../05-development/README.md) | [Nhật ký AI](./prompts-and-reviews.md) | [06-release](../06-release/README.md) | [Glossary](./glossary.md)

# Module: Team Retrospective

**Từ viết tắt trong file:** PR, DEF, DEC, AI, T1–T6. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh `07-showcase/retrospective.md`: buổi nhìn lại cả dự án của nhóm. **Nội dung do nhóm nói ra trong buổi họp**; AI chuẩn bị số liệu trước và ghi lại sau.

## 1. Trước buổi họp (AI chuẩn bị)

| Số liệu | Nguồn |
|---|---|
| Velocity từng sprint, điểm kế hoạch vs xong | `05-development/README.md` §3 |
| Số PR, thời gian từ mở tới merge trung bình, số vòng review | GitHub |
| Số DEF theo mức độ, DEF tìm ở UAT vs QA | `06-release/defect-log.md` |
| Quyết định đổi hướng (DEC) và lý do | `decision-log.md` |
| Lỗi AI hay mắc | `prompts-and-reviews.md` |
| Đầu ra đề cương còn `Thiếu` / `Một phần` | `07-showcase/sdlc-index.md` §2 |

## 2. Trong buổi họp (45–60 phút, Scrum Master điều phối)

1. **Dòng thời gian** (10 phút): đi qua T1–T6 bằng số liệu trên; mỗi người đánh dấu lúc thuận lợi, lúc khó.
2. **Start / Stop / Continue** (20 phút): mỗi người viết riêng rồi gom nhóm; một mục riêng cho **cách dùng AI**.
3. **Nguyên nhân gốc** (10 phút): chọn 2 vấn đề lớn nhất, hỏi "vì sao" tới khi ra điều nhóm kiểm soát được.
4. **Hành động** (10 phút): tối đa 3 hành động cho dự án sau, mỗi hành động có vai trò phụ trách.

## 3. Đầu ra: `07-showcase/retrospective.md`

````markdown
## TL;DR                — 3 bài học quan trọng nhất
## 1. Số liệu dự án       — bảng §1 module này
## 2. Dòng thời gian      — mốc chính, lúc thuận lợi / khó
## 3. Start / Stop / Continue — 3 bảng; mục AI riêng
## 4. Nguyên nhân gốc     — 2 vấn đề, chuỗi "vì sao"
## 5. Hành động           — ≤ 3, vai trò phụ trách
## 6. Đóng góp            — theo vai trò: phụ trách gì, PR tiêu biểu (không chấm điểm cá nhân trong repo)
````

## 4. Quy tắc

- Ghi vai trò, không ghi tên; không quy lỗi cho cá nhân.
- Ý kiến ghi đúng lời nhóm nói; AI chỉ sắp xếp, gom nhóm, sửa chính tả.
- Bài học phải cụ thể, làm được ("ước lượng lại sau Sprint 1 bằng velocity thật"), không chung chung ("giao tiếp tốt hơn").

## Kiểm tra trước khi báo xong

- [ ] Số liệu có nguồn; mọi thành viên đã có ý kiến trong Start/Stop/Continue.
- [ ] Có mục riêng về cách dùng AI.
- [ ] Hành động có vai trò phụ trách.
