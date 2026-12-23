> **Liên kết ngữ cảnh:** [05-development](./README.md) | [Module Setup](../00-ai-harness/build-setup.md) | [Kiến trúc §6–§8](../04-architecture/software-architecture.md) | [Glossary](../00-ai-harness/glossary.md)

# Dev Setup — chạy TrekMate trên máy

**Từ viết tắt trong file:** API, CI, SDK, FE / BE. Nghĩa đầy đủ ở [glossary.md](../00-ai-harness/glossary.md).

## 1. Cần có

| Công cụ | Phiên bản | Ghi chú |
|---|---|---|
| Node.js | 22 (xem `.nvmrc`) | Dùng `nvm use` nếu có nvm |
| npm | đi kèm Node 22 | Repo dùng npm workspaces, không dùng yarn/pnpm |
| Git | bất kỳ bản mới | |
| Java | 21 trở lên | Chỉ cần khi chạy Firebase Emulator (từ US-SETUP-02) |
| Firebase CLI | không cần cài; script gọi `npx firebase-tools@15.40.0` | Lần đầu chạy tải Emulator (~vài chục MB) |

## 2. Cài và chạy

```bash
git clone https://github.com/huukhanhh/LingoCraft-AI.git
cd LingoCraft-AI
npm install                         # cài mọi workspace, tự build packages/shared

cp apps/api/.env.example apps/api/.env
npm run dev:api                     # http://localhost:3001/api/v1/health

# terminal khác
npm run dev:web                     # http://localhost:5173 — thấy "API hoạt động"
```

Web gọi `/api/...`; Vite chuyển sang `localhost:3001` khi dev.

## 3. Lệnh thường dùng (chạy ở gốc repo)

| Lệnh | Làm gì |
|---|---|
| `npm run lint` | ESLint cho mọi file TypeScript |
| `npm run format` / `format:check` | Prettier sửa / kiểm định dạng |
| `npm run typecheck` | `tsc --noEmit` cho 3 workspace |
| `npm test` | Vitest cho 3 workspace |
| `npm test -w @trekmate/api` | Chỉ test API (tương tự `@trekmate/web`, `@trekmate/shared`) |
| `npm run build` | Build shared, api, web (`apps/web/dist`) |
| `node scripts/check-bundle-secrets.mjs apps/web/dist` | Kiểm bundle không có secret server (US-SETUP-01-AC02) |
| `npm run emulators` | Bật Firebase Auth + Firestore Emulator (UI ở `localhost:4000`) |
| `npm run test:emulator` | Bật Emulator, chạy test cần Firebase thật (token, Security Rules), rồi tắt |

CI (`.github/workflows/ci.yml`) có 2 job cho mọi PR: `check` (lint → format → typecheck → test → build → kiểm secret) và `emulator` (`npm run test:emulator`).

## 4. Biến môi trường

| Nơi | File mẫu | Bắt buộc hiện tại |
|---|---|---|
| API | `apps/api/.env.example` → `apps/api/.env` | `WEB_ORIGIN`; và Firebase: `FIREBASE_AUTH_EMULATOR_HOST` (máy mình) hoặc `FIREBASE_SERVICE_ACCOUNT` (Vercel, bắt buộc ở production, khi đó không được đặt biến Emulator) |
| Web | `apps/web/.env.example` → `apps/web/.env.local` | chưa có (Firebase config từ US-AUTH-01) |

Thiếu biến bắt buộc, API dừng và in: `Thiếu hoặc sai biến môi trường: WEB_ORIGIN. Xem apps/api/.env.example.` Bảng đầy đủ: [software-architecture.md](../04-architecture/software-architecture.md) §7. Biến `VITE_*` nằm trong bundle trình duyệt nên chỉ chứa giá trị công khai.

## 5. Firebase Emulator (từ US-SETUP-02)

```bash
npm run emulators                    # terminal 1: project demo-trekmate, không đụng dữ liệu thật
npm run dev:api                      # terminal 2: .env mẫu đã trỏ sẵn Emulator
```

API gọi Firebase khi có request cần đăng nhập; `/health` chạy được cả khi chưa bật Emulator.

Từ US-AUTH-02: chưa đặt `SMTP_*` trong `apps/api/.env` thì API không gửi email thật mà in mã OTP ra terminal 2, dạng `[dev-mailer] Mã OTP cho an.sv@example.test: 430910`. Muốn thử gửi thật thì điền 4 biến `SMTP_*`, `MAIL_FROM` theo `.env.example`.

Từ US-AUTH-03: `npm run dev:web` không có `VITE_FIREBASE_CONFIG` thì SPA tự đăng nhập vào Auth Emulator (`127.0.0.1:9099`, project `demo-trekmate`), nên chạy đủ luồng đăng ký → nhập mã → USER-01 trên máy mà không cần project Firebase thật. Trên Vercel (project web) phải đặt `VITE_FIREBASE_CONFIG`.

## 6. Deploy (Tech Lead làm)

1. Tạo 2 project Vercel trỏ cùng repo: **web** (Root Directory `apps/web`) và **api** (Root Directory `apps/api`).
2. Nhập biến môi trường vào từng project (Preview, Production riêng).
3. Thay `REPLACE-WITH-API-PROJECT` trong `apps/web/vercel.json` bằng domain project api.
4. Kiểm US-SETUP-01-AC01: mở URL web thấy "API hoạt động"; mở `<api>/api/v1/health` thấy `"status":"ok"`.
5. Ghi URL vào `05-development/README.md` và mục DEV-R1.

## 7. Lỗi hay gặp

| Triệu chứng | Cách sửa |
|---|---|
| `Cannot find module '@trekmate/shared'` | Chạy `npm install` ở gốc (postinstall build shared) hoặc `npm run build -w @trekmate/shared` |
| Trang chủ báo "Không kết nối được API" | Chưa chạy `npm run dev:api`, hoặc `WEB_ORIGIN` sai cổng |
| `Thiếu hoặc sai biến môi trường` | Tạo `apps/api/.env` từ `.env.example` |
| `npm run test:emulator` báo lỗi Java | Cài JDK 21 trở lên (firebase-tools sắp yêu cầu 25) |
| ESLint báo `'process' is not defined` ở file mới | File nằm ngoài các nhóm file trong `eslint.config.js`; thêm đường dẫn vào nhóm Node |
