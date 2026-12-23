import { createApp } from '../src/create-app.js';
import { loadEnv } from '../src/config/env.js';
import { fakeDeps, type FakeDeps } from './fakes.js';

/** App dùng cho test: env tối thiểu, tắt log, phụ thuộc giả (không gọi Firebase). */
export function testApp(overrides: Record<string, string> = {}, deps: FakeDeps = fakeDeps()) {
  const env = loadEnv({
    NODE_ENV: 'test',
    WEB_ORIGIN: 'http://localhost:5173',
    LOG_LEVEL: 'silent',
    ...overrides,
  });
  return createApp({ env, deps });
}
