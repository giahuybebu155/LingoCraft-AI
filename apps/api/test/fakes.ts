import { AuthFailure, type AppDeps, type AuthUser, type TripAccessInfo } from '../src/lib/deps.js';

/** Người dùng mẫu theo token giả. Email dạng @example.test (build-test.md §3). */
export const USERS = {
  organizer: { uid: 'u-org', email: 'an.sv@example.test', status: 'active', role: 'user' },
  member: { uid: 'u-mem', email: 'binh.sv@example.test', status: 'active', role: 'user' },
  outsider: { uid: 'u-out', email: 'tuan.it@example.test', status: 'active', role: 'user' },
  pending: { uid: 'u-pen', email: 'moi.dk@example.test', status: 'pending', role: 'user' },
  lockedClaim: { uid: 'u-lck', email: 'khoa@example.test', status: 'locked', role: 'user' },
  admin: { uid: 'u-adm', email: 'admin@example.test', status: 'active', role: 'admin' },
} satisfies Record<string, AuthUser>;

export type TokenName = keyof typeof USERS | 'disabled' | 'expired' | 'revoked' | 'garbage';

/** Token giả: `tok-<tên>`. */
export const token = (name: TokenName) => `tok-${name}`;

export const SECRET_TRIP_NAME = 'Đà Lạt bí mật 4N3Đ';

export const TRIPS: Record<string, TripAccessInfo & { name: string }> = {
  'trip-x': {
    id: 'trip-x',
    name: SECRET_TRIP_NAME,
    organizerId: 'u-org',
    memberIds: ['u-org', 'u-mem'],
  },
};

export function fakeDeps(): AppDeps & { tripReads: string[] } {
  const tripReads: string[] = [];
  return {
    tripReads,
    verifier: {
      async verify(idToken) {
        const name = idToken.replace(/^tok-/, '');
        if (name === 'disabled') throw new AuthFailure('disabled');
        if (name === 'expired') throw new AuthFailure('expired');
        if (name === 'revoked') throw new AuthFailure('revoked');
        const user = (USERS as Record<string, AuthUser>)[name];
        if (!user || !idToken.startsWith('tok-')) throw new AuthFailure('invalid');
        return { ...user };
      },
    },
    trips: {
      async getAccessInfo(tripId) {
        tripReads.push(tripId);
        const trip = TRIPS[tripId];
        // Bản thật chỉ trả trường cần kiểm quyền; trả cả tên ở đây để test chắc chắn tên không lọt ra response.
        return trip ? { ...trip } : null;
      },
    },
  };
}
