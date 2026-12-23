import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/create-app.js';
import { loadEnv } from '../src/config/env.js';
import { hashOtp } from '../src/services/otp/otp.js';
import { EXISTING_EMAIL, fakeDeps, type FailStep } from './fakes.js';

/** US-AUTH-02 — endpoint #2 `POST /auth/register` với phụ thuộc giả (api-spec.md §4). */
const PASSWORD = 'Matkhau2026';
const body = { displayName: 'An', email: 'an.sv@example.test', password: PASSWORD };

function setup(...failing: FailStep[]) {
  const deps = fakeDeps();
  failing.forEach((s) => deps.fail.add(s));
  const logs: string[] = [];
  const env = loadEnv({ NODE_ENV: 'test', WEB_ORIGIN: 'http://localhost:5173' });
  const app = createApp({
    env,
    deps,
    logger: { log: (level, msg, fields) => logs.push(JSON.stringify({ level, msg, ...fields })) },
  });
  const post = (b: unknown) =>
    request(app)
      .post('/api/v1/auth/register')
      .send(b as object);
  return { deps, logs, post };
}

describe('US-AUTH-02 Đăng ký tài khoản', () => {
  it('TC-AUTH-02-04 (AC01): email mới → 201 { uid }, claim pending/user, hồ sơ, OTP băm, gửi đúng mã', async () => {
    const { deps, post } = setup();
    const res = await post({ ...body, email: ' An.SV@Example.test ' });

    expect(res.status).toBe(201);
    const uid = res.body.uid as string;
    expect(res.body).toEqual({ uid });
    const acc = deps.accountsById.get(uid)!;
    expect(acc.email).toBe('an.sv@example.test');
    expect(acc.claims).toEqual({ status: 'pending', role: 'user' });
    expect(acc.profile).toEqual({ email: 'an.sv@example.test', displayName: 'An' });

    expect(deps.sentMails).toHaveLength(1);
    const { to, code } = deps.sentMails[0]!;
    expect(to).toBe('an.sv@example.test');
    expect(code).toMatch(/^\d{6}$/);

    const otp = deps.otps.get(uid)!;
    expect(otp.codeHash).toBe(hashOtp(uid, code));
    expect(otp.codeHash).not.toContain(code);
    expect(otp.attemptsLeft).toBe(5);
    expect(otp.expiresAt.getTime() - otp.lastSentAt.getTime()).toBe(10 * 60_000);
  });

  it('TC-AUTH-02-05 (AC02): email đã có tài khoản → 409 email-already-in-use tại trường email, không tạo, không gửi', async () => {
    const { deps, post } = setup();
    const res = await post({ ...body, email: EXISTING_EMAIL });

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('email-already-in-use');
    expect(res.body.error.fields).toHaveProperty('email');
    expect(deps.accountsById.size).toBe(0);
    expect(deps.sentMails).toHaveLength(0);
  });

  it('TC-AUTH-02-06 (AC02): đăng ký hai lần cùng email (khác hoa thường) → lần hai 409', async () => {
    const { deps, post } = setup();
    expect((await post(body)).status).toBe(201);
    const again = await post({ ...body, email: 'AN.SV@example.test' });
    expect(again.status).toBe(409);
    expect(deps.accountsById.size).toBe(1);
  });

  it('TC-AUTH-02-07 (AC03): gửi email lỗi → 502 email-send-failed, tài khoản vẫn còn, không giữ mã chưa gửi', async () => {
    const { deps, post } = setup('sendOtp');
    const res = await post(body);

    expect(res.status).toBe(502);
    expect(res.body.error.code).toBe('email-send-failed');
    expect(res.body.error.message).not.toMatch(/đã gửi mã/i);
    expect(deps.accountsById.size).toBe(1);
    expect(deps.otps.size).toBe(0);
  });

  it('TC-AUTH-02-08 (AC04): body có role admin, status active → tài khoản vẫn chỉ role user, pending (BR-12)', async () => {
    const { deps, post } = setup();
    const res = await post({ ...body, role: 'admin', status: 'active' });

    expect(res.status).toBe(201);
    expect(deps.accountsById.get(res.body.uid)!.claims).toEqual({
      status: 'pending',
      role: 'user',
    });
  });

  it('TC-AUTH-02-09: input sai → 400 validation-failed kèm fields, không tạo tài khoản', async () => {
    const { deps, post } = setup();
    const res = await post({ displayName: 'A', email: 'khong-phai-email', password: '123' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('validation-failed');
    expect(Object.keys(res.body.error.fields).sort()).toEqual(['displayName', 'email', 'password']);
    expect(deps.accountsById.size).toBe(0);
  });

  it.each<FailStep>(['setClaims', 'createProfile', 'saveOtp'])(
    'TC-AUTH-02-10: bước %s lỗi → 500 internal và dọn tài khoản dở dang, đăng ký lại được',
    async (step) => {
      const { deps, post } = setup(step);
      const res = await post(body);
      expect(res.status).toBe(500);
      expect(deps.accountsById.size).toBe(0);
      expect(deps.sentMails).toHaveLength(0);

      deps.fail.clear();
      expect((await post(body)).status).toBe(201);
    },
  );

  it('TC-AUTH-02-11 (NFR-12): log không chứa mật khẩu và mã OTP, kể cả khi gửi email lỗi', async () => {
    const ok = setup();
    await ok.post(body);
    const failed = setup('sendOtp');
    await failed.post(body);

    const logs = [...ok.logs, ...failed.logs].join('\n');
    expect(ok.logs.length + failed.logs.length).toBeGreaterThan(0);
    expect(logs).not.toContain(PASSWORD);
    expect(logs).not.toContain(ok.deps.sentMails[0]!.code);
  });
});
