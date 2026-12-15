import { describe, expect, it } from 'vitest';
import { ERROR_CODES, ERROR_HTTP_STATUS, isErrorCode } from '../src/errors.js';

describe('errors (api-spec.md §5)', () => {
  it('mọi mã lỗi viết thường, gạch nối', () => {
    for (const code of ERROR_CODES) expect(code).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  it('mọi HTTP status là mã lỗi 4xx hoặc 5xx', () => {
    for (const status of Object.values(ERROR_HTTP_STATUS)) {
      expect(status).toBeGreaterThanOrEqual(400);
      expect(status).toBeLessThan(600);
    }
  });

  it('isErrorCode nhận mã có trong bảng, từ chối mã lạ', () => {
    expect(isErrorCode('account-locked')).toBe(true);
    expect(isErrorCode('toString')).toBe(false);
    expect(isErrorCode('made-up-code')).toBe(false);
  });
});
