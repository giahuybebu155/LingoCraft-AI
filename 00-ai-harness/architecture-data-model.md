> **Liên kết ngữ cảnh:** [Architecture Skill](./architecture-skill.md) | [Requirements Contract](./requirements-contract.md) | [PRD §3b](../03-requirements/prd.md) | [Glossary](./glossary.md)

# Module: Data Model (Firestore)

**Từ viết tắt trong file:** US, BR, NFR, VNĐ, `uid` (mã người dùng Firebase Auth). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module viết `04-architecture/db-schema.md`: tên collection, tên trường, kiểu TypeScript, ràng buộc, index và ma trận quyền (đặc tả cho Firestore Security Rules).

## Mục tiêu

Là nguồn duy nhất cho tên dữ liệu. GĐ4 chép khối `ts` sang `packages/shared`, viết Zod schema và `firestore.rules` từ ma trận quyền mà không đặt tên lại.

## Đầu vào

- `prd.md` §3b (thực thể nghiệp vụ — giữ đúng tên: `Trip`, `TripMember`, `ItineraryItem`…), §5 (BR), §3 (vai trò).
- Mục "Thực thể" và "Quyền" của từng US; AC có giới hạn (độ dài, khoảng giá trị).
- `software-architecture.md` §3 (việc nào FE đọc thẳng Firestore).
- Tài liệu Firestore chính thức về giới hạn và index (tra khi chạy).

## Đầu ra: `04-architecture/db-schema.md`

````markdown
## TL;DR
## 1. Cây collection        — khối text cây đường dẫn + Mermaid erDiagram
## 2. Kiểu dùng chung        — khối ts: Vnd, IsoDate, Timestamp, LatLng, enum
## 3. Collection             — mỗi collection: Mục đích · Thực thể PRD · US · Ai ghi (API/Client) · khối ts · bảng ràng buộc
## 4. Truy vấn và index      — bảng: màn hình / truy vấn / index cần
## 5. Ma trận quyền          — bảng: collection | thao tác | Guest | User | Member | Organizer | Admin | API (Admin SDK) | điều kiện
## 6. Dữ liệu dẫn xuất       — trường tính lại khi nào, ai tính
## 7. Vòng đời và xoá dữ liệu
## 8. Dữ liệu seed và test
## Giả định
## Bàn giao
````

## Quy tắc

- **Thiết kế theo truy vấn:** liệt kê truy vấn mà màn hình cần trước, rồi chọn cấu trúc. Mỗi truy vấn ghi index cần.
- **Tiền là `Vnd` nguyên**, không lưu chuỗi đã định dạng (BR-04). Ngày chuyến là `IsoDate` giờ Việt Nam.
- **Trường nhạy cảm chỉ API ghi:** `role`, `status`, `memberIds`, `organizerId`, `verified`, đếm lượt AI, dữ liệu OTP. Client không ghi trực tiếp các collection có quy tắc nghiệp vụ (DEC-04: ghi qua Express).
- **Ma trận quyền từ chối mặc định**; mỗi AC quyền trong US có một dòng tương ứng.
- **Phi chuẩn hoá có chủ đích:** chép dữ liệu (ví dụ `displayName` vào `members`) chỉ khi màn hình cần đọc nhanh; ghi trường nào là bản chép, khi nào làm mới.
- **Dữ liệu cá nhân tối thiểu:** mỗi trường cá nhân ghi lý do (requirements-contract §6). OTP chỉ lưu dạng băm.
- Không ghim giới hạn Firestore từ trí nhớ; tra và ghi nguồn khi một quyết định dựa vào nó.

## Kiểm tra trước khi xong

- [ ] Mọi thực thể trong PRD §3b có collection hoặc ghi rõ "gộp vào …".
- [ ] Mọi collection có đủ dòng read / create / update / delete trong ma trận quyền.
- [ ] Khối `ts` khớp bảng ràng buộc; enum đủ giá trị.
- [ ] Mọi truy vấn có index; mọi BR về dữ liệu (BR-04, 08, 09) có ràng buộc.
