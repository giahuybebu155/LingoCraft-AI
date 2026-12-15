> **Liên kết ngữ cảnh:** [Architecture Skill](./architecture-skill.md) | [Module Data Model](./architecture-data-model.md) | [Module API](./architecture-api.md) | [US Lịch trình AI](../03-requirements/user-stories/us-02-ai-itinerary-generator.md) | [Glossary](./glossary.md)

# Module: AI Contract (Gemini)

**Từ viết tắt trong file:** AI, POI, JSON Schema, NFR, BR, `[DOC: web – …]` (nguồn web có ngày tra). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module viết `04-architecture/ai-contract.md`: TrekMate đưa gì cho Gemini, nhận gì, kiểm tra gì, xử lý lỗi và chi phí thế nào. Đây là chỗ khoá rủi ro "AI bịa địa điểm" (Luật 1 trong `skill.md`, BR-11, NFR-03) bằng quy tắc phía server, không chỉ bằng lời dặn trong prompt.

## Mục tiêu

Agent code viết được service sinh lịch và bộ kiểm tra đầu ra mà không tự nghĩ prompt, schema hay cách xử lý khi AI trả sai.

## Đầu vào

- US-PLAN-01, US-SETUP-03 (AC, giả định A-6, A-14), BR-11, NFR-01, NFR-03, NFR-06, NFR-12.
- `db-schema.md` (`ItineraryItem`, `AiPlanRequest`, `UserProfile`).
- DEC-06 (model qua biến môi trường).
- Tài liệu Gemini API (model hiện hành, structured output, giới hạn) và Google Places API (tìm địa điểm, giá) — **tra khi chạy**.

## Đầu ra: `04-architecture/ai-contract.md`

````markdown
## TL;DR
## 1. Tác vụ AI           — ID | mục đích | US | endpoint gọi
## 2. Cấu hình            — model (biến môi trường), chế độ JSON, nhiệt độ, timeout — kèm nguồn và ngày tra
## 3. Đầu vào             — dữ liệu từ chuyến và hồ sơ (chỉ trường cần, không dữ liệu cá nhân), prompt nguyên văn có biến {…}
## 4. Đầu ra              — JSON Schema; bảng ánh xạ trường AI → ItineraryItem; trường nào server tự tính
## 5. Xác minh địa điểm   — cách đối chiếu Places, ngưỡng khớp, khi nào gắn "Chưa có vị trí"
## 6. Kiểm tra sau khi nhận — bảng V1…Vn: kiểm tra | nếu sai
## 7. Lỗi, thử lại, giới hạn — tình huống | hành vi | trừ lượt? | mã lỗi | chữ người dùng thấy
## 8. Chi phí, cache, log
## 9. Bộ kiểm thử hợp đồng — tình huống | fixture | kết quả mong đợi (chạy bằng phản hồi giả, không gọi API thật trong CI)
## Giả định
## Bàn giao
````

## Quy tắc

- **AI đề xuất, server xác minh.** Toạ độ chỉ lấy từ Google Places; `verified = true` chỉ do server gán sau khi khớp. Không tin toạ độ hay cờ do AI trả.
- **AI không tính tiền, không quyết định quyền.** Tổng chi phí, thứ tự lưu, cờ xác minh do server tính.
- **Prompt là đặc tả, viết nguyên văn.** Đổi prompt là tăng `promptVersion` và lưu phiên bản vào `AiPlanRequest`.
- **Không ghim tên model, giá, quota từ trí nhớ.** Tra tài liệu chính thức, ghi ngày tra; model đọc từ biến môi trường `GEMINI_MODEL` (DEC-06).
- **Không gửi dữ liệu cá nhân** (email, số điện thoại, tên thành viên) vào prompt; log không chứa nội dung prompt có dữ liệu người dùng.
- Mọi lỗi có mã, có quy tắc trừ lượt, có chữ người dùng thấy.

## Kiểm tra trước khi xong

- [ ] BR-11 và NFR-03 được thực thi bằng kiểm tra phía server.
- [ ] Mọi trường đầu ra ánh xạ được sang `ItineraryItem`.
- [ ] Timeout tổng khớp NFR-01; giới hạn lượt khớp A-14 / NFR-06.
- [ ] Có ít nhất 6 tình huống kiểm thử ở §9, gồm hợp lệ, sai cấu trúc, timeout, địa điểm không tìm thấy.
- [ ] Tên model và giới hạn có nguồn và ngày tra.
