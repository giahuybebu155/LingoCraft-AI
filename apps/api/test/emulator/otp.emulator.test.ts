import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/create-app.js';
import { createFirebaseDeps } from '../../src/lib/deps.js';
import { firebaseAuth, firestore } from '../../src/lib/firebase-admin.js';
import { emulatorEnv, resetEmulators, signIn } from './setup.js';

/** US-AUTH-03 với Firebase thật: token pending thật, transaction trên otpCodes, claim active. */
const env = emulatorEnv();
const auth = firebaseAuth(env);
const db = firestore(env);
const EMAIL = 'an.sv@example.test';
const PASSWORD = 'Matkhau2026';

async function registered() {
  const sent: string[] = [];
  const deps = {
    ...createFirebaseDeps(env),
    mailer: {
      async sendOtp(_to: string, _name: string, code: string) {
        sent.push(code);
      },
    },
  };
  const app = createApp({ env, deps, logger: { log: () => {} } });
  const reg = await request(app)
    .post('/api/v1/auth/register')
    .send({ displayName: 'An', email: EMAIL, password: PASSWORD });
  expect(reg.status).toBe(201);
  const idToken = await signIn(EMAIL, PASSWORD);
  const post = (path: string, body: object = {}, tok = idToken) =>
    request(app).post(`/api/v1${path}`).set('Authorization', `Bearer ${tok}`).send(body);
  return { app, uid: reg.body.uid as string, sent, post };
}

beforeEach(async () => {
  await resetEmulators();
});

describe('US-AUTH-03 trên Emulator', () => {
  it('TC-AUTH-03-16 (AC01): mã đúng → claim active, users.status active, otpCodes bị xoá; token mới qua guard user', async () => {
    const { uid, sent, post } = await registered();
    const wrong = sent[0] === '000000' ? '111111' : '000000';
    expect((await post('/auth/otp/verify', { code: wrong })).body.error.attemptsLeft).toBe(4);

    const ok = await post('/auth/otp/verify', { code: sent[0]! });
    expect(ok.status).toBe(200);
    expect((await auth.getUser(uid)).customClaims).toEqual({ status: 'active', role: 'user' });
    expect((await db.collection('users').doc(uid).get()).get('status')).toBe('active');
    expect((await db.collection('otpCodes').doc(uid).get()).exists).toBe(false);

    // Token cũ vẫn mang claim pending; đăng nhập lại (tương đương getIdToken(true)) thì active
    const fresh = await signIn(EMAIL, PASSWORD);
    expect((await post('/auth/otp/verify', { code: '123456' }, fresh)).body).toEqual({
      status: 'active',
    });
  });

  it('TC-AUTH-03-17 (AC04): 8 lần đoán sai song song → đúng 5 lần otp-invalid, attemptsLeft không âm', async () => {
    const { uid, sent, post } = await registered();
    const wrong = sent[0] === '000000' ? '111111' : '000000';
    const results = await Promise.all(
      Array.from({ length: 8 }, () => post('/auth/otp/verify', { code: wrong })),
    );
    const codes = results.map((r) => r.body.error.code as string);
    expect(codes.filter((c) => c === 'otp-invalid')).toHaveLength(5);
    expect(codes.filter((c) => c === 'otp-attempts-exceeded')).toHaveLength(3);
    expect((await db.collection('otpCodes').doc(uid).get()).get('attemptsLeft')).toBe(0);
    expect((await post('/auth/otp/verify', { code: sent[0]! })).status).toBe(429);
  });

  it('TC-AUTH-03-18 (AC05): gửi lại ngay sau đăng ký → 429 kèm retryAfterSec', async () => {
    const { post } = await registered();
    const res = await post('/auth/otp/resend');
    expect(res.status).toBe(429);
    expect(res.body.error.code).toBe('otp-resend-too-soon');
    expect(res.body.error.retryAfterSec).toBeGreaterThan(55);
  });

  it('TC-AUTH-01-07 (AC01, AC03): GET /me với token thật — pending trước, active sau khi xác minh', async () => {
    const { app, sent, post } = await registered();
    const me = (tok: string) =>
      request(app).get('/api/v1/me').set('Authorization', `Bearer ${tok}`);
    const before = await me(await signIn(EMAIL, PASSWORD));
    expect(before.body).toMatchObject({ email: EMAIL, displayName: 'An', status: 'pending' });
    await post('/auth/otp/verify', { code: sent[0]! });
    expect((await me(await signIn(EMAIL, PASSWORD))).body.status).toBe('active');
  });
});
