import { createApp } from '../src/app.js';
import { loadEnv } from '../src/config/env.js';

/** App dùng cho test: env tối thiểu, tắt log. */
export function testApp(overrides: Record<string, string> = {}) {
  const env = loadEnv({
    NODE_ENV: 'test',
    WEB_ORIGIN: 'http://localhost:5173',
    LOG_LEVEL: 'silent',
    ...overrides,
  });
  return createApp({ env });
}
