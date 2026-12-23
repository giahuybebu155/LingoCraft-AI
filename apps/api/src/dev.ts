import { createApp } from './create-app.js';
import { EnvError, loadEnv } from './config/env.js';

/** Chạy API trên máy: `npm run dev:api` (đọc apps/api/.env nếu có). */
try {
  const env = loadEnv(process.env);
  createApp({ env }).listen(env.PORT, () => {
    console.info(`TrekMate API: http://localhost:${env.PORT}/api/v1/health`);
  });
} catch (error) {
  if (error instanceof EnvError) {
    console.error(error.message);
    process.exit(1);
  }
  throw error;
}
