import { Router } from 'express';
import type { MeResponse } from '@trekmate/shared';
import type { AppDeps } from '../lib/deps.js';
import { currentUser } from '../middleware/auth.js';
import type { Guards } from '../middleware/guards.js';

/** Nhóm `/me` (api-spec.md §3 #5–#7). #6, #7 thêm ở US-AUTH-07, US-AUTH-06. */
export function meRouter(deps: AppDeps, guards: Guards): Router {
  const router = Router();

  // #5 — Pending, User (US-AUTH-01-AC03: client đọc status để chuyển AUTH-03; locked bị guard chặn → 403)
  router.get('/me', ...guards.pendingOrActive, async (_req, res) => {
    const user = currentUser(res.locals);
    const body: MeResponse = {
      uid: user.uid,
      email: user.email,
      displayName: await deps.accounts.getDisplayName(user.uid),
      // Claim là nguồn sự thật (db-schema §3 users), không đọc status từ document
      status: user.status,
      role: user.role,
    };
    res.json(body);
  });

  return router;
}
