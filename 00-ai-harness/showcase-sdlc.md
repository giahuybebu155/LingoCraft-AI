> **Liên kết ngữ cảnh:** [Showcase Skill](./showcase-skill.md) | [README](../README.md) | [06-release](../06-release/README.md) | [Glossary](./glossary.md)

# Module: Hồ sơ SDLC + sản phẩm hoàn chỉnh

**Từ viết tắt trong file:** SDLC, T1–T6, PR, US, DEC, UAT. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh `07-showcase/sdlc-index.md`: **một trang** đi qua cả vòng đời, mỗi đầu ra trong checklist đề cương trỏ tới file hoặc bằng chứng của nó.

## 1. Cấu trúc

````markdown
## TL;DR                 — TrekMate là gì, phát hành bản nào, URL, 3 con số nổi bật (có nguồn)
## 1. Sản phẩm           — §3 module này
## 2. Checklist đề cương  — bảng §2 module này
## 3. Dòng thời gian      — gantt hoặc bảng: tuần, sprint, mốc, PR chính
## 4. Truy vết mẫu        — một story đi hết chuỗi: persona → vấn đề → FR → US → AC → màn hình → endpoint → code → TC → UAT
## 5. Quyết định quan trọng — 5–8 DEC ảnh hưởng nhiều nhất, một dòng mỗi cái
````

## 2. Bảng checklist đề cương

Một dòng cho **mỗi đầu ra** của 6 tuần (đủ danh sách trong đề cương, không gộp), cột: Tuần · Đầu ra · File / bằng chứng · Trạng thái (`Có` / `Một phần` / `Thiếu`) · Ghi chú.

| Tuần | Đầu ra | File / bằng chứng |
|---|---|---|
| T1 | Discovery: thị trường, vấn đề, persona | `01-discovery/01…05`, `personas/` |
| T2 | Vision, Value Proposition, PRD, Journey Map, Backlog, US + AC | `01-discovery/03, 06, 07`, `03-requirements/` |
| T2 | Prototype UI/UX | `02-design-system/prototype/` |
| T2 | Kiến trúc giải pháp, thiết kế DB | `04-architecture/` |
| T3 | Môi trường dev, cấu trúc repo, nền DB/API, bản chạy đầu tiên, PR + code review | `05-development/dev-setup.md`, `apps/`, PR có review |
| T4 | MVP lõi, nối FE–BE, test case + test data, kết quả test, tài liệu kỹ thuật | `05-development/test-cases.md`, CI, `04-architecture/` cập nhật |
| T5 | Test report, Defect Log, UAT, deploy, Release Notes, hướng dẫn | `06-release/` |
| T6 | SDLC, AI Skills Kit, đánh giá giá trị, thuyết trình, Retrospective | `07-showcase/` |

Trạng thái `Thiếu` hoặc `Một phần` phải có lý do; đây là chỗ giảng viên nhìn đầu tiên.

## 3. Mục "Sản phẩm"

- URL Production, phiên bản, ngày phát hành, link Release Notes.
- Tài khoản demo (email `@example.test`, mật khẩu chỉ đưa trực tiếp cho giảng viên, **không ghi trong repo**).
- 3–5 ảnh màn hình chính (dùng lại `06-release/screenshots/`).
- Kịch bản demo 3 phút (trùng phần demo của thuyết trình).

## Kiểm tra trước khi báo xong

- [ ] Mọi link trong trang mở được (chạy kiểm link nội bộ).
- [ ] Bảng checklist đủ mọi đầu ra của đề cương, không bỏ dòng nào.
- [ ] Chuỗi truy vết mẫu dùng một story đã `Done` và đã qua UAT.
