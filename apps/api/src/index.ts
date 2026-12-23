import express, { type Express } from 'express';
import { createApp } from './create-app.js';
import { EnvError, loadEnv } from './config/env.js';

/**
 * Điểm vào cho Vercel: Vercel nhận diện Express khi file này export app mặc định
 * [DOC: web – vercel.com/docs/frameworks/backend/express, 12/2026].
 * Vercel tìm entry theo thứ tự src/app → src/index → src/server, nên KHÔNG thêm file src/app.ts
 * hay src/server.ts (test/entry.test.ts kiểm).
 *
 * Thiếu biến môi trường (US-SETUP-01-AC03): không để function sập với lỗi 500 không rõ lý do,
 * mà trả 500 `internal` nêu TÊN biến thiếu (không bao giờ nêu giá trị) và ghi vào Logs của Vercel.
 */
function buildApp(): Express {
  try {
    return createApp({ env: loadEnv(process.env) });
  } catch (error) {
    if (!(error instanceof EnvError)) throw error;
    console.error(error.message);
    const fallback = express();
    fallback.use((_req, res) => {
      res.status(500).json({ error: { code: 'internal', message: error.message } });
    });
    return fallback;
  }
}

const app = buildApp();

export default app;
