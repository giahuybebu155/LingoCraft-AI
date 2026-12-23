import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/create-app.js';
import { loadEnv } from '../src/config/env.js';
import {
  evaluateOtpAttempt,
  hashOtp,
  newOtpRecord,
  resendWaitSeconds,
} from '../src/services/otp/otp.js';
import { fakeDeps, token, USERS, type FailStep, type TokenName } from './fakes.js';

/** US-AUTH-03 — endpoint #3 `/auth/otp/verify`, #4 `/auth/otp/resend` với phụ thuộc giả. */
const UID = USERS.pending.uid;
const CODE = '482190';

function setup(
  opts: { otp?: 'fresh' | 'expired' | 'none' | 'sent30sAgo'; fail?: FailStep[] } = {},
) {
  const deps = fakeDeps();
  opts.fail?.forEach((s) => deps.fail.add(s));
  deps.accountsById.set(UID, { email: USERS.pending.email, password: 'x', displayName: 'Mới' });
  const now = Date.now();
  const kind = opts.otp ?? 'fresh';
  if (kind === 'fresh') deps.otps.set(UID, newOtpRecord(UID, CODE, new Date(now - 61_000)));
  if (kind === 'sent30sAgo') deps.otps.set(UID, newOtpRecord(UID, CODE, new Date(now - 30_000)));
  if (kind === 'expired') deps.otps.set(UID, newOtpRecord(UID, CODE, new Date(now - 11 * 60_000)));
  const logs: string[] = [];
  const app = createApp({
    env: loadEnv({ NODE_ENV: 'test', WEB_ORIGIN: 'http://localhost:5173' }),
    deps,
    logger: { log: (level, msg, f) => logs.push(JSON.stringify({ level, msg, ...f })) },
  });
  const verify = (code: unknown, who: TokenName = 'pending') =>
    request(app)
      .post('/api/v1/auth/otp/verify')
      .set('Authorization', `Bearer ${token(who)}`)
      .send({ code });
  const resend = (who: TokenName = 'pending') =>
    request(app)
      .post('/api/v1/auth/otp/resend')
      .set('Authorization', `Bearer ${token(who)}`);
  return { deps, logs, verify, resend };
}

describe('US-AUTH-03 Xác minh email bằng OTP', () => {
  it('TC-AUTH-03-02 (AC01): mã đúng, còn hạn → 200 active, kích hoạt tài khoản, xoá mã', async () => {
    const { deps, verify } = setup();
    const res = await verify(CODE);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'active' });
    expect(deps.activated).toEqual([UID]);
    expect(deps.otps.has(UID)).toBe(false);
  });

  it('TC-AUTH-03-03 (AC02): mã sai → 400 otp-invalid kèm attemptsLeft giảm dần, vẫn pending', async () => {
    const { deps, verify } = setup();
    const first = await verify('000000');
    expect(first.status).toBe(400);
    expect(first.body.error).toMatchObject({ code: 'otp-invalid', attemptsLeft: 4 });
    expect(first.body.error.message).toContain('còn 4 lần');
    expect((await verify('000001')).body.error.attemptsLeft).toBe(3);
    expect(deps.activated).toEqual([]);
  });

  it('TC-AUTH-03-04 (AC03): mã quá 10 phút → 400 otp-expired, gợi ý gửi mã mới, không trừ lượt', async () => {
    const { deps, verify } = setup({ otp: 'expired' });
    const res = await verify(CODE);
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('otp-expired');
    expect(res.body.error.message).toMatch(/gửi mã mới/);
    expect(deps.otps.get(UID)!.attemptsLeft).toBe(5);
    expect(deps.activated).toEqual([]);
  });

  it('TC-AUTH-03-05 (AC04): sai 5 lần → lần 6 dù đúng mã vẫn 429 otp-attempts-exceeded', async () => {
    const { deps, verify } = setup();
    for (let i = 0; i < 5; i++) expect((await verify('999999')).status).toBe(400);
    const sixth = await verify(CODE);
    expect(sixth.status).toBe(429);
    expect(sixth.body.error).toMatchObject({ code: 'otp-attempts-exceeded', attemptsLeft: 0 });
    expect(deps.activated).toEqual([]);
  });

  it('TC-AUTH-03-06 (AC04): sau khi gửi mã mới thì nhập lại được, đủ 5 lượt', async () => {
    const { deps, verify, resend } = setup();
    for (let i = 0; i < 5; i++) await verify('999999');
    expect((await resend()).status).toBe(200);
    const code = deps.sentMails.at(-1)!.code;
    expect(deps.otps.get(UID)!.attemptsLeft).toBe(5);
    expect((await verify(code)).status).toBe(200);
  });

  it('TC-AUTH-03-07 (AC05): gửi lại trước 60 giây → 429 otp-resend-too-soon kèm retryAfterSec, không gửi', async () => {
    const { deps, resend } = setup({ otp: 'sent30sAgo' });
    const res = await resend();
    expect(res.status).toBe(429);
    expect(res.body.error.code).toBe('otp-resend-too-soon');
    expect(res.body.error.retryAfterSec).toBeGreaterThanOrEqual(29);
    expect(res.body.error.retryAfterSec).toBeLessThanOrEqual(30);
    expect(deps.sentMails).toHaveLength(0);
  });

  it('TC-AUTH-03-08 (AC05): sau 60 giây → gửi mã mới, mã cũ hết dùng, retryAfterSec 60', async () => {
    const { deps, verify, resend } = setup();
    const res = await resend();
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ retryAfterSec: 60 });
    expect(deps.sentMails).toEqual([
      { to: USERS.pending.email, displayName: 'Mới', code: expect.stringMatching(/^\d{6}$/) },
    ]);
    const fresh = deps.sentMails[0]!.code;
    expect(deps.otps.get(UID)!.codeHash).toBe(hashOtp(UID, fresh));
    expect(deps.otps.get(UID)!.attemptsLeft).toBe(5);
    // Mã cũ không còn dùng (bỏ qua trường hợp hiếm mã mới trùng mã cũ)
    if (fresh !== CODE) expect((await verify(CODE)).body.error.code).toBe('otp-invalid');
  });

  it('TC-AUTH-03-09 (US-AUTH-02-AC03): chưa có mã vì lần gửi trước lỗi → gửi lại được ngay', async () => {
    const { deps, resend } = setup({ otp: 'none' });
    expect((await resend()).status).toBe(200);
    expect(deps.sentMails).toHaveLength(1);
  });

  it('TC-AUTH-03-10: gửi lại mà SMTP lỗi → 502 email-send-failed, không giữ mã chưa gửi', async () => {
    const { deps, resend } = setup({ fail: ['sendOtp'] });
    const res = await resend();
    expect(res.status).toBe(502);
    expect(res.body.error.code).toBe('email-send-failed');
    expect(deps.otps.has(UID)).toBe(false);
  });

  it('TC-AUTH-03-11 (quyền): không token → 401; tài khoản bị khoá → 403 account-locked', async () => {
    const { verify, resend } = setup();
    expect((await verify(CODE, 'garbage')).status).toBe(401);
    const locked = await resend('lockedClaim');
    expect(locked.status).toBe(403);
    expect(locked.body.error.code).toBe('account-locked');
  });

  it('TC-AUTH-03-12: tài khoản đã active gọi lại → 200, không ghi, không gửi email', async () => {
    const { deps, verify, resend } = setup();
    expect((await verify('000000', 'member')).body).toEqual({ status: 'active' });
    expect((await resend('member')).body).toEqual({ retryAfterSec: 0 });
    expect(deps.activated).toEqual([]);
    expect(deps.sentMails).toHaveLength(0);
    expect(deps.otps.get(UID)!.attemptsLeft).toBe(5);
  });

  it('TC-AUTH-03-13: mã không đủ 6 số → 400 validation-failed, không trừ lượt', async () => {
    const { deps, verify } = setup();
    const res = await verify('12345');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('validation-failed');
    expect(deps.otps.get(UID)!.attemptsLeft).toBe(5);
  });

  it('TC-AUTH-03-14 (NFR-12): log không chứa mã OTP', async () => {
    const { deps, logs, verify } = setup();
    await verify('000000');
    await verify(CODE);
    const s2 = setup({ otp: 'none' });
    await s2.resend();
    const all = [...logs, ...s2.logs].join('\n');
    expect(all).not.toContain(CODE);
    expect(all).not.toContain(s2.deps.sentMails[0]!.code);
    expect(deps.activated).toEqual([UID]);
  });
});

describe('Hàm OTP thuần (A-2)', () => {
  const t0 = new Date('2026-12-23T08:00:00Z');
  const rec = newOtpRecord('u1', '123456', t0);

  it('TC-AUTH-03-15: biên hạn 10 phút và chờ 60 giây', () => {
    const at = (ms: number) => new Date(t0.getTime() + ms);
    expect(evaluateOtpAttempt(rec, 'u1', '123456', at(10 * 60_000 - 1)).result.kind).toBe('ok');
    expect(evaluateOtpAttempt(rec, 'u1', '123456', at(10 * 60_000)).result.kind).toBe('expired');
    expect(resendWaitSeconds(rec, at(59_001))).toBe(1);
    expect(resendWaitSeconds(rec, at(60_000))).toBe(0);
    expect(resendWaitSeconds(null, t0)).toBe(0);
  });
});
