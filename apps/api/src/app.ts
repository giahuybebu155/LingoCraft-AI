import cors from 'cors';
import express, { type Express } from 'express';
import { API_BASE_PATH } from '@trekmate/shared';
import type { Env } from './config/env.js';
import { createLogger, type Logger } from './lib/logger.js';
import { errorHandler, notFound } from './middleware/error-handler.js';
import { requestId } from './middleware/request-id.js';
import { healthRouter } from './routes/health.js';

export interface AppDeps {
  env: Env;
  logger?: Logger;
}

/**
 * Tạo app Express. Test gọi hàm này với env giả; src/index.ts gọi với process.env.
 * Thứ tự middleware theo api-spec.md §2. Router mới gắn dưới `api` theo bảng endpoint §3.
 */
export function createApp({ env, logger = createLogger(env.LOG_LEVEL) }: AppDeps): Express {
  const app = express();
  app.disable('x-powered-by');

  app.use(requestId);
  app.use(cors({ origin: env.WEB_ORIGIN, exposedHeaders: ['X-Request-Id'] }));
  app.use(express.json({ limit: '100kb' }));

  const api = express.Router();
  api.use(healthRouter(env));
  // US-SETUP-02: api.use(auth, accountStatus) trước các router cần đăng nhập.

  app.use(API_BASE_PATH, api);
  app.use(notFound);
  app.use(errorHandler(logger));
  return app;
}
