import { describe, expect, it, vi } from 'vitest';
import { loadEnv } from '../src/config/env.js';
import { createMailer, otpEmail } from '../src/services/mail/mailer.js';
import { generateOtp, hashOtp, newOtpRecord, otpMatches } from '../src/services/otp/otp.js';

describe('OTP (A-2) và mailer — US-AUTH-02', () => {
  it('TC-AUTH-02-14: mã luôn 6 chữ số; băm khác nhau giữa hai uid; so khớp đúng mã', () => {
    for (let i = 0; i < 200; i++) expect(generateOtp()).toMatch(/^\d{6}$/);
    expect(hashOtp('u1', '012345')).not.toBe(hashOtp('u2', '012345'));
    const rec = newOtpRecord('u1', '012345', new Date('2026-12-23T08:00:00Z'));
    expect(otpMatches('u1', '012345', rec.codeHash)).toBe(true);
    expect(otpMatches('u1', '012346', rec.codeHash)).toBe(false);
    expect(otpMatches('u2', '012345', rec.codeHash)).toBe(false);
    expect(rec.expiresAt.toISOString()).toBe('2026-12-23T08:10:00.000Z');
  });

  it('TC-AUTH-02-15: email OTP có mã, hạn 10 phút và tên người nhận', () => {
    const mail = otpEmail('An', '482190');
    expect(mail.subject).toContain('482190');
    expect(mail.text).toContain('Chào An');
    expect(mail.text).toContain('10 phút');
  });

  it('TC-AUTH-02-16: không có SMTP — development in mã ra terminal, môi trường khác báo lỗi (thành email-send-failed)', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    const dev = createMailer(
      loadEnv({ WEB_ORIGIN: 'http://localhost:5173', FIREBASE_AUTH_EMULATOR_HOST: 'x:1' }),
    );
    await dev.sendOtp('an.sv@example.test', 'An', '482190');
    expect(info).toHaveBeenCalledWith(expect.stringContaining('482190'));

    const test = createMailer(loadEnv({ NODE_ENV: 'test', WEB_ORIGIN: 'http://localhost:5173' }));
    await expect(test.sendOtp('an.sv@example.test', 'An', '482190')).rejects.toThrow();
  });
});
