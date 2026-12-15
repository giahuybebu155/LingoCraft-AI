> **Liên kết ngữ cảnh:** [Release Skill](./release-skill.md) | [Build Setup](./build-setup.md) | [Kiến trúc §6–§7](../04-architecture/software-architecture.md) | [Dev Setup §6](../05-development/dev-setup.md) | [Glossary](./glossary.md)

# Module: Deploy + Release Notes

**Từ viết tắt trong file:** MVP, CI, PR, US, DEF, NFR, SemVer (Semantic Versioning). Nghĩa đầy đủ ở [glossary.md](./glossary.md).

Module sinh hai đầu ra T5: **MVP đã deploy** (bằng chứng ở `06-release/deploy-checklist.md`) và **`06-release/release-notes.md`**.

## 1. Bản Preview để QA và UAT

1. Tech Lead tạo hoặc kiểm 2 project Vercel (web, api) theo `dev-setup.md` §6.
2. Firebase project `trekmate-dev` cho Preview (kiến trúc §6): bật Authentication email/mật khẩu, tạo Firestore, deploy `firestore.rules` và `firestore.indexes.json`.
3. Nhập biến môi trường Preview theo `software-architecture.md` §7; production **không** có biến Emulator (test TC-SETUP-02-18).
4. Ghi URL Preview vào `06-release/README.md`.

## 2. Deploy Production: `06-release/deploy-checklist.md`

````markdown
## Phiên bản        — vX.Y.Z, commit, ngày, người thực hiện (vai trò)
## Trước deploy
- [ ] Tiêu chí phát hành (release-skill.md §5) đạt; link test report, UAT
- [ ] CI xanh trên commit phát hành
- [ ] Firebase `trekmate-prod`: Auth bật, Rules và index đã deploy (`firebase deploy --only firestore`)
- [ ] Biến môi trường Production đủ, khoá Gemini/Places/SMTP là khoá riêng của Production, có giới hạn
- [ ] Khoá Maps trình duyệt giới hạn theo domain Production
- [ ] Tài khoản Admin đầu tiên được đặt claim `role: admin` bằng script, không qua giao diện
## Deploy
- [ ] Promote commit lên Production trên Vercel (api trước, web sau)
- [ ] Gắn tag Git `vX.Y.Z` vào commit
## Sau deploy (smoke test, ≤ 15 phút)
- [ ] `GET /api/v1/health` trả `ok`
- [ ] Đăng ký → OTP → đăng nhập bằng tài khoản `@example.test`
- [ ] Tạo chuyến, mở lịch trình; người ngoài vào link chuyến bị chặn
- [ ] Bundle không chứa secret (`scripts/check-bundle-secrets.mjs` trên bản build Production)
- [ ] Giám sát uptime trỏ vào `/health` (NFR-02)
## Rollback   — cách quay về bản trước trên Vercel (Instant Rollback), ai quyết, khi nào
## Kết quả     — URL Production, giờ hoàn tất, sự cố
````

Agent chuẩn bị checklist và lệnh; **người có quyền** thực hiện và tick. Không ghi khoá, mật khẩu vào file.

## 3. Release Notes: `06-release/release-notes.md`

- **Phiên bản** theo SemVer: bản phát hành MVP là `v1.0.0`; sửa lỗi sau đó `v1.0.1`; thêm tính năng `v1.1.0`.
- **Nguồn:** PR đã merge vào `main` từ bản trước (tiêu đề có mã US/DEF). Lấy danh sách bằng GitHub (lọc PR merged theo ngày) rồi nhóm lại; không viết từ trí nhớ.
- **Viết cho người dùng**, không viết tên file hay hàm.

````markdown
# TrekMate vX.Y.Z — <ngày>
## Điểm nổi bật       — 2–4 câu, việc người dùng làm được
## Tính năng mới      — theo Scope; mỗi dòng: mô tả cho người dùng (US-…)
## Sửa lỗi            — mô tả (DEF-nn)
## Known Issues       — DEF còn mở, cách vượt
## Chưa có trong bản này — story "Sau MVP" người dùng hay hỏi
## Cho nhóm phát triển — thay đổi cấu hình, biến môi trường, migration dữ liệu (nếu có)
````

## Kiểm tra trước khi báo xong

- [ ] Deploy checklist được tick bởi người thực hiện, có URL Production và tag Git.
- [ ] Release Notes khớp danh sách PR đã merge; mọi DEF Open ở Known Issues.
- [ ] Không có secret trong cả hai file.
