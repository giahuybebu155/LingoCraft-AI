import { describe, expect, it } from 'vitest';
import { toAuthUser } from '../src/lib/deps.js';

describe('toAuthUser — đọc custom claim (BR-12, từ chối mặc định)', () => {
  it('TC-SETUP-02-14: thiếu claim status → pending; thiếu role → user', () => {
    expect(toAuthUser({ uid: 'u1' })).toEqual({
      uid: 'u1',
      email: null,
      status: 'pending',
      role: 'user',
    });
  });

  it('TC-SETUP-02-15: claim lạ không được nâng quyền', () => {
    const user = toAuthUser({ uid: 'u1', status: 'superuser', role: 'Admin' });
    expect(user.status).toBe('pending');
    expect(user.role).toBe('user');
  });

  it('TC-SETUP-02-16: claim hợp lệ giữ nguyên', () => {
    expect(
      toAuthUser({ uid: 'u1', email: 'a@example.test', status: 'active', role: 'admin' }),
    ).toEqual({
      uid: 'u1',
      email: 'a@example.test',
      status: 'active',
      role: 'admin',
    });
  });
});
