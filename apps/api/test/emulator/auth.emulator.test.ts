import express from 'express';
import request from 'supertest';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createFirebaseDeps } from '../../src/lib/deps.js';
import { firebaseAuth, firestore } from '../../src/lib/firebase-admin.js';
import { errorHandler } from '../../src/middleware/error-handler.js';
import { createGuards } from '../../src/middleware/guards.js';
import { requestId } from '../../src/middleware/request-id.js';
import { emulatorEnv, resetEmulators, signIn, sleep } from './setup.js';

/**
 * US-SETUP-02 với Firebase thật (Emulator): token thật, verifyIdToken(checkRevoked), Firestore thật.
 * Bổ sung cho test/guards.test.ts (bản giả), để chắc ánh xạ mã lỗi của Admin SDK đúng.
 */
const env = emulatorEnv();
const auth = firebaseAuth(env);
const db = firestore(env);
const PASSWORD = 'Matkhau#2026';

function app() {
  const g = createGuards(createFirebaseDeps(env));
  const a = express();
  a.use(requestId);
  a.get('/trips', ...g.user, (_req, res) => res.json({ ok: true }));
  a.get('/admin/users', ...g.admin, (_req, res) => res.json({ ok: true }));
  a.get('/trips/:tripId', ...g.tripMember, (_req, res) => res.json({ ok: true }));
  a.use(errorHandler({ log: () => {} }));
  return a;
}

async function createUser(email: string, claims: Record<string, string>) {
  const user = await auth.createUser({ email, password: PASSWORD });
  await auth.setCustomUserClaims(user.uid, claims);
  return { uid: user.uid, token: await signIn(email, PASSWORD) };
}

beforeAll(async () => {
  await resetEmulators();
});

beforeEach(async () => {
  await resetEmulators();
});

describe('US-SETUP-02 trên Emulator', () => {
  it('TC-SETUP-02-21 (AC01): token thật hợp lệ → 200; không token → 401', async () => {
    const { token } = await createUser('an.sv@example.test', { status: 'active', role: 'user' });
    expect(
      (await request(app()).get('/trips').set('Authorization', `Bearer ${token}`)).status,
    ).toBe(200);
    const none = await request(app()).get('/trips');
    expect(none.status).toBe(401);
    expect(none.body.error.code).toBe('unauthenticated');
  });

  it('TC-SETUP-02-22 (AC02): khoá theo đúng thứ tự api-spec #31 (disable → claim → revoke) → 403 account-locked với token cũ', async () => {
    const { uid, token } = await createUser('khoa@example.test', {
      status: 'active',
      role: 'user',
    });
    await sleep(1100); // revokeRefreshTokens tính theo giây; token phải cấp trước mốc thu hồi
    await auth.updateUser(uid, { disabled: true });
    await auth.setCustomUserClaims(uid, { status: 'locked', role: 'user' });
    await auth.revokeRefreshTokens(uid);

    const res = await request(app()).get('/trips').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('account-locked');
  });

  it('TC-SETUP-02-23: chỉ thu hồi phiên (không khoá) → 401 session-expired', async () => {
    const { uid, token } = await createUser('dangxuat@example.test', {
      status: 'active',
      role: 'user',
    });
    await sleep(1100);
    await auth.revokeRefreshTokens(uid);
    const res = await request(app()).get('/trips').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('session-expired');
  });

  it('TC-SETUP-02-24 (AC03): vai trò user gọi API quản trị → 403 forbidden', async () => {
    const { token } = await createUser('binh.sv@example.test', { status: 'active', role: 'user' });
    const res = await request(app()).get('/admin/users').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('forbidden');
  });

  it('TC-SETUP-02-25 (AC04): đọc trips/{id} trong Firestore; người ngoài → 403 không lộ tên, thành viên → 200', async () => {
    const owner = await createUser('an.sv@example.test', { status: 'active', role: 'user' });
    const outsider = await createUser('tuan.it@example.test', { status: 'active', role: 'user' });
    await db
      .collection('trips')
      .doc('trip-x')
      .set({
        name: 'Đà Lạt bí mật',
        organizerId: owner.uid,
        memberIds: [owner.uid],
      });

    const denied = await request(app())
      .get('/trips/trip-x')
      .set('Authorization', `Bearer ${outsider.token}`);
    expect(denied.status).toBe(403);
    expect(denied.body.error.code).toBe('not-trip-member');
    expect(JSON.stringify(denied.body)).not.toContain('Đà Lạt');

    const allowed = await request(app())
      .get('/trips/trip-x')
      .set('Authorization', `Bearer ${owner.token}`);
    expect(allowed.status).toBe(200);
  });
});
