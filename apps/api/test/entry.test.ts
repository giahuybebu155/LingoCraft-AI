import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { EnvError } from '../src/config/env.js';

/**
 * Entry cho Vercel (US-SETUP-01-AC01). Vercel chọn file Express đầu tiên theo thứ tự
 * app → index → server ở gốc và trong src/ [DOC: vercel.com/docs/frameworks/backend/express].
 * Lỗi 23/12/2026: src/app.ts (chỉ export createApp) bị chọn thay src/index.ts → mọi request 500.
 */
const root = fileURLToPath(new URL('..', import.meta.url));
const EXTS = ['js', 'cjs', 'mjs', 'ts', 'cts', 'mts'];

/** Môi trường production đủ biến; từng test bỏ hoặc làm hỏng một biến. Không phụ thuộc env của máy chạy. */
const PROD: Record<string, string | undefined> = {
  NODE_ENV: 'production',
  WEB_ORIGIN: 'https://trekmate-web.vercel.app',
  PORT: undefined,
  LOG_LEVEL: 'silent',
  FIREBASE_PROJECT_ID: 'demo-trekmate',
  FIREBASE_SERVICE_ACCOUNT: '{"project_id":"p"}',
  FIREBASE_AUTH_EMULATOR_HOST: undefined,
  FIRESTORE_EMULATOR_HOST: undefined,
  SMTP_HOST: 'smtp.gmail.com',
  SMTP_PORT: undefined,
  SMTP_USER: 'nhom@example.test',
  SMTP_PASS: 'app-password-SECRET',
  MAIL_FROM: 'TrekMate <nhom@example.test>',
};

function stubProd(overrides: Record<string, string | undefined> = {}) {
  for (const [k, v] of Object.entries({ ...PROD, ...overrides })) vi.stubEnv(k, v);
}

async function importEntryExpectingEnvError() {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  const error = await import('../src/index.js').then(
    () => null,
    (e: unknown) => e,
  );
  // resetModules nạp lại env.ts nên so theo tên lớp, không dùng instanceof
  expect((error as Error | null)?.name).toBe('EnvError');
  return { error: error as EnvError, logged: log.mock.calls.flat().join('\n') };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
  vi.restoreAllMocks();
});

describe('Entry Vercel', () => {
  it('TC-SETUP-01-13: chỉ src/index.ts là ứng viên entry và có import Express trực tiếp', () => {
    const candidates = ['app', 'index', 'server', 'src/app', 'src/index', 'src/server'].flatMap(
      (name) => EXTS.map((ext) => `${name}.${ext}`),
    );
    const found = candidates.filter((f) => existsSync(`${root}${f}`));
    expect(found).toEqual(['src/index.ts']);
    // @vercel/express kiểm tra mã nguồn của chính entry trước khi biên dịch TypeScript.
    const source = readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');
    expect(source).toMatch(/^import\s+[^;]+?\s+from\s+['"]express['"]/m);
  });

  // Lần import đầu nạp cả Firebase Admin SDK, có thể vượt 5 giây trên máy chạy CI.
  it(
    'TC-SETUP-01-14: đủ biến production → src/index.ts export app, /health 200',
    { timeout: 15_000 },
    async () => {
      stubProd();
      const { default: app } = await import('../src/index.js');
      expect((await request(app).get('/api/v1/health')).status).toBe(200);
    },
  );

  // Lỗi 24/12/2026: jwks-rsa (của firebase-admin) require() bản jose chỉ có ESM. Node trên máy cho phép,
  // còn runtime của Vercel thì không → ERR_REQUIRE_ESM, mọi request 500. Cờ bên dưới tắt require(ESM)
  // để máy và CI giống Vercel. Bản jose có CommonJS được giữ bằng "overrides" ở package.json gốc.
  it(
    'TC-SETUP-01-15: mọi thư viện của API nạp được khi runtime không hỗ trợ require(ESM)',
    { timeout: 30_000 },
    () => {
      const pkg = JSON.parse(readFileSync(`${root}package.json`, 'utf8')) as {
        dependencies: Record<string, string>;
      };
      const names = Object.keys(pkg.dependencies).flatMap((name) =>
        name === 'firebase-admin' ? [`${name}/app`, `${name}/auth`, `${name}/firestore`] : [name],
      );
      const code = names.map((name) => `await import(${JSON.stringify(name)});`).join('');
      const args = ['--no-experimental-require-module', '--input-type=module', '-e', code];
      expect(() =>
        execFileSync(process.execPath, args, { cwd: root, stdio: 'pipe' }),
      ).not.toThrow();
    },
  );

  it('TC-SETUP-01-11 (AC03): thiếu SMTP_HOST → dừng khởi động, log máy chủ nêu tên biến, không lộ giá trị', async () => {
    stubProd({ SMTP_HOST: undefined });
    const { error, logged } = await importEntryExpectingEnvError();
    expect(error.variables).toEqual(['SMTP_HOST']);
    expect(logged).toContain('SMTP_HOST');
    expect(logged).not.toContain(PROD.SMTP_PASS);
  });

  it('TC-SETUP-01-12 (AC03): service account không phải JSON → dừng, log nêu tên biến, không in giá trị', async () => {
    const broken = '{"private_key":"SECRET-VALUE"';
    stubProd({ FIREBASE_SERVICE_ACCOUNT: broken });
    const { error, logged } = await importEntryExpectingEnvError();
    expect(error.variables).toEqual(['FIREBASE_SERVICE_ACCOUNT']);
    expect(logged).toContain('FIREBASE_SERVICE_ACCOUNT');
    expect(logged).not.toContain('SECRET-VALUE');
  });
});
