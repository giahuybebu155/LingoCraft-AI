import { describe, expect, it } from 'vitest';
import { loginInputSchema, registerInputSchema, verifyOtpInputSchema } from '../src/auth.js';

const valid = { displayName: 'An', email: 'an.sv@example.test', password: 'matkhau26' };

describe('registerInputSchema (US-AUTH-02)', () => {
  it('TC-AUTH-02-01 (AC01): input hợp lệ → chuẩn hoá email về chữ thường, bỏ khoảng trắng', () => {
    const out = registerInputSchema.parse({
      displayName: '  An  ',
      email: ' An.SV@Example.TEST ',
      password: 'matkhau26',
    });
    expect(out).toEqual({ displayName: 'An', email: 'an.sv@example.test', password: 'matkhau26' });
  });

  it('TC-AUTH-02-02: biên tên hiển thị 2–50 ký tự, mật khẩu ≥ 8 ký tự', () => {
    expect(registerInputSchema.safeParse({ ...valid, displayName: 'A' }).success).toBe(false);
    expect(registerInputSchema.safeParse({ ...valid, displayName: 'A'.repeat(50) }).success).toBe(
      true,
    );
    expect(registerInputSchema.safeParse({ ...valid, displayName: 'A'.repeat(51) }).success).toBe(
      false,
    );
    expect(registerInputSchema.safeParse({ ...valid, password: '1234567' }).success).toBe(false);
    expect(registerInputSchema.safeParse({ ...valid, password: '12345678' }).success).toBe(true);
    expect(registerInputSchema.safeParse({ ...valid, email: 'an.sv' }).success).toBe(false);
  });

  it('TC-AUTH-02-03 (AC04): trường `role` client gửi bị bỏ khỏi dữ liệu đã kiểm', () => {
    const out = registerInputSchema.parse({ ...valid, role: 'admin', status: 'active' });
    expect(out).not.toHaveProperty('role');
    expect(out).not.toHaveProperty('status');
  });
});

describe('verifyOtpInputSchema (US-AUTH-03)', () => {
  it('TC-AUTH-03-01: chỉ nhận đúng 6 chữ số, giữ số 0 ở đầu', () => {
    expect(verifyOtpInputSchema.parse({ code: ' 012345 ' })).toEqual({ code: '012345' });
    for (const code of ['12345', '1234567', '12a456', '', '12 345']) {
      expect(verifyOtpInputSchema.safeParse({ code }).success).toBe(false);
    }
  });
});

describe('loginInputSchema (US-AUTH-01)', () => {
  it('TC-AUTH-01-01 (AUTH-01-AC01): email sai định dạng hoặc thiếu mật khẩu → lỗi tại trường', () => {
    expect(loginInputSchema.parse({ email: ' An.SV@example.test ', password: 'x' })).toEqual({
      email: 'an.sv@example.test',
      password: 'x',
    });
    const bad = loginInputSchema.safeParse({ email: 'an.sv', password: '' });
    expect(bad.success).toBe(false);
    expect(bad.error?.issues.map((i) => i.path[0]).sort()).toEqual(['email', 'password']);
  });
});
