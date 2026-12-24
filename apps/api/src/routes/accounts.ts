import type { Router } from 'express';
import { profileSchema, preferencesSchema } from '@trekmate/shared';
import { currentUser } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { accounts } from '../services/accounts.js';
import type { RouteContext } from './index.js';
export function accountRoutes(api: Router, ctx: RouteContext) {
  const service = accounts(ctx);
  const { user } = ctx.guards;
  api.patch('/me/profile', ...user, validate(profileSchema), async (req, res) => {
    await service.profile(currentUser(res.locals).uid, req.body);
    res.sendStatus(204);
  });
  api.put('/me/preferences', ...user, validate(preferencesSchema), async (req, res) => {
    await service.preferences(currentUser(res.locals).uid, req.body);
    res.sendStatus(204);
  });
}
