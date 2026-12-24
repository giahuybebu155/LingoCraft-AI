import { Timestamp } from 'firebase-admin/firestore';
import type { Preferences, Profile } from '@trekmate/shared';
import type { RouteContext } from '../routes/index.js';
import { AppError } from '../lib/app-error.js';
import { firestore } from '../lib/firebase-admin.js';

export function accounts({ env }: RouteContext) {
  const users = () => firestore(env).collection('users');
  return {
    async profile(
      uid: string,
      patch: Pick<Partial<Profile>, 'displayName' | 'avatarUrl' | 'phone' | 'uid'>,
    ) {
      if (patch.uid !== undefined && patch.uid !== uid)
        throw new AppError('forbidden', 'Bạn chỉ có thể chỉnh sửa tài khoản của mình.');
      const db = firestore(env);
      await db.runTransaction(async (tx) => {
        const memberships = await tx.get(
          db.collection('trips').where('memberIds', 'array-contains', uid),
        );
        const changes = {
          ...(patch.displayName ? { displayName: patch.displayName } : {}),
          ...(patch.avatarUrl ? { avatarUrl: patch.avatarUrl } : {}),
        };
        if (Object.keys(changes).length)
          for (const trip of memberships.docs)
            tx.update(trip.ref.collection('members').doc(uid), changes);
        tx.update(users().doc(uid), {
          ...changes,
          ...(patch.phone !== undefined ? { phone: patch.phone } : {}),
          updatedAt: Timestamp.now(),
        });
      });
    },
    async preferences(uid: string, input: Preferences) {
      await users()
        .doc(uid)
        .update({ ...input, updatedAt: Timestamp.now() });
    },
  };
}
