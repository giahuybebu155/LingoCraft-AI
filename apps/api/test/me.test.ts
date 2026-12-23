import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { fakeDeps, token, USERS, type TokenName } from './fakes.js';
import { testApp } from './helpers.js';

/** US-AUTH-01 — endpoint #5 `GET /me`. */
function get(who: TokenName | null) {
  const deps = fakeDeps();
  deps.accountsById.set(USERS.member.uid, {
    email: USERS.member.email,
    password: 'x',
    displayName: 'Bình',
  });
  const req = request(testApp({}, deps)).get('/api/v1/me');
  return who ? req.set('Authorization', `Bearer ${token(who)}`) : req;
}

describe('GET /me (US-AUTH-01)', () => {
  it('TC-AUTH-01-02 (AC01): tài khoản active → 200 hồ sơ, status và role theo claim', async () => {
    const res = await get('member');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      uid: USERS.member.uid,
      email: USERS.member.email,
      displayName: 'Bình',
      status: 'active',
      role: 'user',
    });
  });

  it('TC-AUTH-01-03 (AC03): tài khoản pending → 200 status pending (để client chuyển AUTH-03)', async () => {
    const res = await get('pending');
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: 'pending', displayName: null });
  });

  it('TC-AUTH-01-04 (AC04): claim locked → 403 account-locked; user bị disable → 403', async () => {
    expect((await get('lockedClaim')).body.error.code).toBe('account-locked');
    expect((await get('disabled')).body.error.code).toBe('account-locked');
  });

  it('TC-AUTH-01-05: không token → 401; phiên bị thu hồi → 401 session-expired', async () => {
    expect((await get(null)).status).toBe(401);
    expect((await get('revoked')).body.error.code).toBe('session-expired');
  });

  it('TC-AUTH-01-06: role admin lấy từ claim', async () => {
    expect((await get('admin')).body.role).toBe('admin');
  });
});
