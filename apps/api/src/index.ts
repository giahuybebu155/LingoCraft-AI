import type { Express } from 'express';
import { createApp } from './create-app.js';
import { EnvError, loadEnv } from './config/env.js';

/**
 * Giữ import kiểu Express ngay trong file này. @vercel/express đọc mã nguồn trước khi
 * biên dịch và chỉ chọn entry có import Express trực tiếp. Vercel chạy app export mặc định
 * [DOC: web – vercel.com/docs/frameworks/backend/express, 12/2026].
 * Vercel tìm entry theo thứ tự src/app → src/index → src/server, nên KHÔNG thêm file src/app.ts
 * hay src/server.ts (test/entry.test.ts kiểm).
 *
 * Thiếu biến môi trường → dừng khởi động (US-SETUP-01-AC03). Ghi TÊN biến (không bao giờ ghi giá trị)
 * vào log máy chủ trước khi dừng, để Logs của Vercel cho biết cần thêm biến nào; client chỉ thấy lỗi chung.
 */
function loadEnvOrExit() {
  try {
    return loadEnv(process.env);
  } catch (error) {
    if (error instanceof EnvError) console.error(error.message);
    throw error;
  }
}

const app: Express = createApp({ env: loadEnvOrExit() });

export default app;
