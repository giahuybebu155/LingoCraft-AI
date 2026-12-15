import { createApp } from './app.js';
import { loadEnv } from './config/env.js';

/**
 * Điểm vào cho Vercel: Vercel nhận diện Express khi file này export app mặc định
 * [DOC: web – vercel.com/docs/frameworks/backend/express, 12/2026].
 * Thiếu biến môi trường → loadEnv ném EnvError, function dừng (US-SETUP-01-AC03).
 */
const app = createApp({ env: loadEnv(process.env) });

export default app;
