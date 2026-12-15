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
    const env = loadEnv({ WEB_ORIGIN: 'https://trekmate.vercel.app' });
    expect(env.PORT).toBe(3001);
    expect(env.NODE_ENV).toBe('development');
  });
});
