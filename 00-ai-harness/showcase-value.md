> **Liên kết ngữ cảnh:** [Showcase Skill](./showcase-skill.md) | [Product Vision §3](../01-discovery/03-product-vision.md) | [PRD §6](../03-requirements/prd.md) | [06-release](../06-release/README.md) | [Glossary](./glossary.md)

# Module: Đánh giá giá trị

**Từ viết tắt trong file:** OKR, KPI, NFR, CSAT, UAT, VNĐ. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh `07-showcase/value-evaluation.md`: so **mục tiêu đã cam kết** với **kết quả đo thật**, và giá trị sản phẩm mang lại cho persona.

## 1. Bảng mục tiêu ↔ kết quả

Lấy **nguyên văn** mục tiêu từ Product Vision (O1–O4) và PRD §6 (NFR); không viết lại cho dễ đạt.

| Mục tiêu | Chỉ số | Ngưỡng cam kết | Kết quả đo | Nguồn số liệu | Đạt? | Giải thích |
|---|---|---|---|---|---|---|
| O1 / NFR-01 | Thời gian sinh lịch AI | theo NFR-01 | p95 = … giây (n = …) | log NFR-12, test report §6 | | |
| O1 / NFR-02 | Uptime | ≥ 99,5% | | công cụ giám sát `/health` | | |
| O2 / NFR-03 | % marker có toạ độ từ Places | 100% | | log xác minh địa điểm | | |
| O3 / NFR-05 | CSAT | ≥ 85% | | `uat-result.md` | | |
| O4 / NFR-06 | Chi phí API + hạ tầng | ≤ 1.800.000 VNĐ | | bảng chi phí dịch vụ | | |

- Cột **Đạt?**: `Đạt` / `Không đạt` / `Chưa đo` — không có mức "gần đạt".
- Chỉ số thuộc tính năng chưa làm (ví dụ tối ưu tuyến nếu US-PLAN-03 không vào bản phát hành) ghi `Ngoài phạm vi bản phát hành` kèm DEC.

## 2. Giá trị cho người dùng

- Với mỗi persona: vấn đề ban đầu (Problem Statement, Value Proposition) → điều làm được bây giờ → bằng chứng (kịch bản UAT, câu trích từ khảo sát).
- So với cách làm cũ trong As-is journey (ví dụ số ứng dụng phải dùng, thời gian lên kế hoạch), chỉ khi có số đo trong UAT.

## 3. Giá trị cho nhóm và học phần

- Phạm vi: điểm kế hoạch vs điểm đã xong (velocity), story cắt và lý do (DEC-03).
- Chất lượng: số test, % AC có TC, số DEF theo mức độ.
- Hiệu quả AI: dẫn sang `ai-skills-kit.md` §4.

## 4. Kết luận

3–5 câu: đạt gì, chưa đạt gì, đề xuất bước tiếp theo nếu phát triển tiếp (lấy từ backlog "Sau MVP" và góp ý UAT).

## Kiểm tra trước khi báo xong

- [ ] Mỗi kết quả có nguồn và ngày đo.
- [ ] Ngưỡng chép đúng từ Vision/PRD (đối chiếu lại).
- [ ] Mọi chỉ số `Không đạt` có giải thích, không bị bỏ khỏi bảng.
