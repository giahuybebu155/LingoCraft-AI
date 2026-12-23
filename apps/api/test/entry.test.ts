import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';

/**
 * Entry cho Vercel (US-SETUP-01-AC01). Vercel chọn file Express đầu tiên theo thứ tự
 * app → index → server ở gốc và trong src/ [DOC: vercel.com/docs/frameworks/backend/express].
 * Lỗi 23/12/2026: src/app.ts (chỉ export createApp) bị chọn thay src/index.ts → mọi request 500.
 */
const root = fileURLToPath(new URL('..', import.meta.url));
const EXTS = ['js', 'cjs', 'mjs', 'ts', 'cts', 'mts'];

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('Entry Vercel', () => {
  it('TC-SETUP-01-09: chỉ src/index.ts là ứng viên entry Express của Vercel', () => {
    const candidates = ['app', 'index', 'server', 'src/app', 'src/index', 'src/server'].flatMap(
      (name) => EXTS.map((ext) => `${name}.${ext}`),
    );
    const found = candidates.filter((f) => existsSync(`${root}${f}`));
    expect(found).toEqual(['src/index.ts']);
  });

  it('TC-SETUP-01-10: src/index.ts export app mặc định; /health trả 200', async () => {
    vi.stubEnv('NODE_ENV', 'test');
    vi.stubEnv('WEB_ORIGIN', 'http://localhost:5173');
    vi.stubEnv('LOG_LEVEL', 'silent');
    const { default: app } = await import('../src/index.js');
    expect((await request(app).get('/api/v1/health')).status).toBe(200);
  });

  it('TC-SETUP-01-11 (AC03): thiếu biến → mọi request 500 nêu tên biến, không sập, không lộ giá trị', async () => {
    const secret = '{"private_key":"SECRET-VALUE"';
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('WEB_ORIGIN', 'https://trekmate-web.vercel.app');
    vi.stubEnv('FIREBASE_SERVICE_ACCOUNT', secret); // JSON hỏng
    vi.stubEnv('FIREBASE_AUTH_EMULATOR_HOST', '');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { default: app } = await import('../src/index.js');
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(500);
    expect(res.body.error.code).toBe('internal');
    expect(res.body.error.message).toContain('FIREBASE_SERVICE_ACCOUNT');
    expect(res.body.error.message).toContain('SMTP_HOST');
    expect(JSON.stringify(res.body)).not.toContain('SECRET-VALUE');
  });
});
