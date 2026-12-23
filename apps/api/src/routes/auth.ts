import { Router } from 'express';
import { registerInputSchema } from '@trekmate/shared';
import type { AppDeps } from '../lib/deps.js';
import type { Logger } from '../lib/logger.js';
import { validate } from '../middleware/validate.js';
import { registerAccount, type RegisterCommand } from '../services/auth/register.js';

/** Nhóm `/auth/*` (api-spec.md §3 #2–#4). #3, #4 (OTP) thêm ở US-AUTH-03. */
export function authRouter(deps: AppDeps, logger: Logger): Router {
  const router = Router();

  // #2 — Công khai (US-AUTH-02)
  router.post('/auth/register', validate(registerInputSchema), async (req, res) => {
    const input = req.body as RegisterCommand; // đã qua validate: email chữ thường, tên đã trim
    res.status(201).json(await registerAccount(deps, logger, input));
  });

  return router;
}
