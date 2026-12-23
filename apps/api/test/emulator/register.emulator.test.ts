import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/create-app.js';
import { createFirebaseDeps } from '../../src/lib/deps.js';
import { firebaseAuth, firestore } from '../../src/lib/firebase-admin.js';
import { hashOtp } from '../../src/services/otp/otp.js';
import { emulatorEnv, resetEmulators, signIn } from './setup.js';

/**
 * US-AUTH-02 với Firebase thật (Emulator): tạo user Auth, claim, users/{uid}, otpCodes/{uid}.
 * Chỉ thay mailer bằng bản giả để đọc mã đã gửi.
 */
const env = emulatorEnv();
const auth = firebaseAuth(env);
const db = firestore(env);
const PASSWORD = 'Matkhau2026';

function setup(mailFails = false) {
  const sent: string[] = [];
  const deps = {
    ...createFirebaseDeps(env),
    mailer: {
      async sendOtp(_to: string, _name: string, code: string) {
        if (mailFails) throw new Error('smtp down');
        sent.push(code);
      },
    },
  };
  const app = createApp({ env, deps, logger: { log: () => {} } });
  const post = (b: object) => request(app).post('/api/v1/auth/register').send(b);
  return { sent, post };
}

beforeEach(async () => {
  await resetEmulators();
});

describe('US-AUTH-02 trên Emulator', () => {
  it('TC-AUTH-02-17 (AC01, AC04): tạo đủ Auth user, claim pending/user, users/{uid}, OTP băm; đăng nhập được bằng mật khẩu', async () => {
    const { sent, post } = setup();
    const res = await post({
      displayName: 'An',
      email: 'An.SV@example.test',
      password: PASSWORD,
      role: 'admin',
    });
    expect(res.status).toBe(201);
    const uid = res.body.uid as string;

    const user = await auth.getUser(uid);
    expect(user.email).toBe('an.sv@example.test');
    expect(user.displayName).toBe('An');
    expect(user.customClaims).toEqual({ status: 'pending', role: 'user' });

    const profile = (await db.collection('users').doc(uid).get()).data();
    expect(profile).toMatchObject({
      uid,
      email: 'an.sv@example.test',
      displayName: 'An',
      interests: [],
      status: 'pending',
      role: 'user',
    });
    expect(profile?.createdAt).toBeDefined();

    const otp = (await db.collection('otpCodes').doc(uid).get()).data();
    expect(otp?.codeHash).toBe(hashOtp(uid, sent[0]!));
    expect(otp?.attemptsLeft).toBe(5);
    expect(otp?.expiresAt.toMillis() - otp?.lastSentAt.toMillis()).toBe(10 * 60_000);

    // Client đăng nhập bằng SDK sau khi đăng ký (api-spec §4), token mang claim pending
    expect(await signIn('an.sv@example.test', PASSWORD)).toBeTruthy();
  });

  it('TC-AUTH-02-18 (AC02): email đã có trong Firebase Auth → 409, chỉ còn một tài khoản', async () => {
    const { post } = setup();
    await auth.createUser({ email: 'da.co@example.test', password: PASSWORD });
    const res = await post({ displayName: 'An', email: 'da.co@example.test', password: PASSWORD });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('email-already-in-use');
    expect((await auth.listUsers()).users).toHaveLength(1);
    expect((await db.collection('users').get()).size).toBe(0);
  });

  it('TC-AUTH-02-19 (AC03): SMTP lỗi → 502, tài khoản pending vẫn còn, không có otpCodes', async () => {
    const { post } = setup(true);
    const res = await post({ displayName: 'An', email: 'an.sv@example.test', password: PASSWORD });
    expect(res.status).toBe(502);
    expect(res.body.error.code).toBe('email-send-failed');
    const user = await auth.getUserByEmail('an.sv@example.test');
    expect(user.customClaims).toEqual({ status: 'pending', role: 'user' });
    expect((await db.collection('otpCodes').doc(user.uid).get()).exists).toBe(false);
  });
});
