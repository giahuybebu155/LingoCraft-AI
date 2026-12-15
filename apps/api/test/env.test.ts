import { describe, expect, it } from 'vitest';
import { EnvError, loadEnv } from '../src/config/env.js';

describe('US-SETUP-01-AC03 — kiểm biến môi trường khi khởi động', () => {
  it('TC-SETUP-01-04: thiếu WEB_ORIGIN → EnvError nêu tên biến', () => {
    expect(() => loadEnv({})).toThrow(EnvError);
    try {
      loadEnv({});
    } catch (error) {
      expect((error as EnvError).variables).toEqual(['WEB_ORIGIN']);
      expect((error as Error).message).toContain('WEB_ORIGIN');
    }
  });

  it('TC-SETUP-01-05: biến sai định dạng → báo tên, KHÔNG in giá trị', () => {
    const secretLike = 'not-a-url-SECRET-VALUE';
    try {
      loadEnv({ WEB_ORIGIN: secretLike });
      expect.unreachable();
    } catch (error) {
      expect((error as Error).message).toContain('WEB_ORIGIN');
      expect((error as Error).message).not.toContain(secretLike);
    }
  });

  it('TC-SETUP-01-06: đủ biến → giá trị mặc định đúng', () => {
    const env = loadEnv({
      WEB_ORIGIN: 'https://trekmate.vercel.app',
      FIREBASE_AUTH_EMULATOR_HOST: '127.0.0.1:9099',
    });
    expect(env.PORT).toBe(3001);
    expect(env.NODE_ENV).toBe('development');
  });
});

describe('US-SETUP-02 — biến Firebase', () => {
  const base = { WEB_ORIGIN: 'https://trekmate.vercel.app' };

  it('TC-SETUP-02-17: không có service account lẫn Emulator → báo FIREBASE_SERVICE_ACCOUNT', () => {
    expect(() => loadEnv(base)).toThrow(/FIREBASE_SERVICE_ACCOUNT/);
  });

  it('TC-SETUP-02-18: production không được bật Emulator', () => {
    expect(() =>
      loadEnv({
        ...base,
        NODE_ENV: 'production',
        FIREBASE_SERVICE_ACCOUNT: '{"project_id":"p"}',
        FIREBASE_AUTH_EMULATOR_HOST: '127.0.0.1:9099',
      }),
    ).toThrow(/FIREBASE_AUTH_EMULATOR_HOST/);
  });

  it('TC-SETUP-02-19: service account không phải JSON → báo tên, không in giá trị', () => {
    const value = 'private-key-SECRET-not-json';
    try {
      loadEnv({ ...base, FIREBASE_SERVICE_ACCOUNT: value });
      expect.unreachable();
    } catch (error) {
      expect((error as Error).message).toContain('FIREBASE_SERVICE_ACCOUNT');
      expect((error as Error).message).not.toContain(value);
    }
  });

  it('TC-SETUP-02-20: production có service account JSON → hợp lệ', () => {
    const env = loadEnv({
      ...base,
      NODE_ENV: 'production',
      FIREBASE_SERVICE_ACCOUNT: '{"project_id":"p"}',
    });
    expect(env.FIREBASE_SERVICE_ACCOUNT).toBeDefined();
  });
});
