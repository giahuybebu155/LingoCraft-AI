> **Liên kết ngữ cảnh:** [Build Skill](./build-skill.md) | [Conventions](./build-conventions.md) | [Test](./build-test.md) | [Review](./build-review.md) | [Docs](./build-docs.md) | [Product Backlog](../03-requirements/product-backlog.md) | [Glossary](./glossary.md)

# Module: Story (làm một User Story từ đầu tới PR)

**Từ viết tắt trong file:** US, AC, TC, PR, CI, DoD, FE / BE, API. Nghĩa đầy đủ ở [glossary.md](./glossary.md).

## Mục tiêu

Mỗi story đi hết một vòng giống nhau, để bất kỳ thành viên hay công cụ AI nào cũng nhận và trả việc được, và giảng viên đọc PR là thấy đủ: story → TC → code → kết quả test → review.

## 1. Chọn story và tạo nhánh

1. Mở `03-requirements/product-backlog.md` §2, lấy story **`Ready`** đầu tiên của sprint hiện tại chưa có ai nhận trong `05-development/README.md`.
2. Story `Chờ OPEN-nn` / `Chờ REQ-OPEN-nn`: đọc `03-requirements/open-decisions.md`. Có giả định `A-n` dùng được thì làm theo giả định và ghi rõ trong PR; không có thì hỏi PO trước.
3. Ghi tên vai trò nhận việc và `In progress` vào bảng story ở `05-development/README.md`.
4. `git switch main && git pull && git switch -c feat/<us-id>-<mô-tả>`.

## 2. Đọc hợp đồng của story

| Đọc | Lấy ra |
|---|---|
| Story trong `user-stories/*.md` | Câu story, AC, Ngoài phạm vi, Thực thể, Phụ thuộc |
| `api-spec.md` §3–§5 | Endpoint của story, quyền, input/output, mã lỗi |
| `db-schema.md` | Collection, trường, kiểu, dòng ma trận quyền |
| `ai-contract.md` (nếu story dùng AI) | Prompt, schema, kiểm tra V1–V6, lỗi |
| `prototype-screens.md` + prototype | Screen ID, trạng thái, chữ hiển thị |

Viết danh sách TC **trước khi code** (module `build-test` §2) và đặt vào mô tả PR nháp.

## 3. Code theo thứ tự

```mermaid
flowchart LR
    S["shared: kieu, Zod schema, ham nghiep vu + unit test"] --> A["api: service, route, middleware + integration test"]
    A --> W["web: page, component, goi API + component test"]
    W --> E["Chay thu dau-cuoi: dev:api + dev:web (+ Emulator)"]
```

- **shared trước** vì API và web cùng dùng; sửa kiểu ở một chỗ.
- **API trước web**: test integration của API là bằng chứng AC phía server (quyền, BR, lỗi).
- **Web sau cùng**: route theo Screen ID, gọi `api<T>()`, xử lý từng mã lỗi theo `api-spec.md` §5.
- Mỗi bước nhỏ chạy test của package đó (`npm test -w @trekmate/api`) trước khi sang bước sau.

**Prompt mẫu cho từng bước:**

```text
Đọc build-conventions.md, story [US-…] trong [file], đoạn [endpoint/collection] trong api-spec.md và db-schema.md.
Viết [service/route/page] cho [AC-…] trong [đường dẫn]. Kèm test mang mã TC-… cho từng AC.
Chỉ dùng tên dữ liệu và mã lỗi có trong hợp đồng. Không sửa file ngoài phạm vi story.
```

## 4. Kiểm trước khi mở PR

1. `npm run lint && npm run typecheck && npm test && npm run build` ở gốc repo.
2. Chạy thử: `npm run dev:api`, `npm run dev:web`, đi đường chính và ít nhất một đường lỗi của story trên trình duyệt ở 390 px và 1280 px.
3. Đi qua checklist tự review ([build-review.md](./build-review.md) §1).
4. Cập nhật tài liệu ([build-docs.md](./build-docs.md)).

## 5. Mở PR và hoàn tất

1. `git push -u origin <nhánh>`, mở PR vào `main` theo template.
2. Mô tả PR có: story, bảng AC ↔ TC ↔ kết quả, ảnh chụp màn hình (nếu có UI), phần AI sinh, cách test lại.
3. Gắn ít nhất một người review (Tech Lead hoặc Developer khác). Sửa theo nhận xét bằng commit mới, không force-push khi đang review.
4. CI xanh + review đồng ý → squash merge. Cập nhật story thành `Done` trong `05-development/README.md`.

## Khi bị chặn

| Tình huống | Làm gì |
|---|---|
| AC mâu thuẫn hợp đồng API/DB | Dừng phần đó, ghi "Báo lại cho giai đoạn trước" trong `05-development/README.md`, hỏi Tech Lead |
| Cần endpoint/trường chưa có | Đề xuất bổ sung `api-spec.md` / `db-schema.md` trong cùng PR, đánh dấu `[PROP]`, Tech Lead duyệt |
| Story quá lớn (> 1 ngày làm) | Tách thành nhiều PR theo AC (ví dụ API trước, UI sau), PR nào cũng có test |
| Dịch vụ ngoài chưa có khoá (Gemini, SMTP) | Code theo hợp đồng với bản giả trong test; ghi `[TBD: cấu hình khoá]` trong PR |
