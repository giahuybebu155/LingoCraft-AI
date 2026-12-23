import type { Router } from 'express';
import type { Env } from '../config/env.js';
import type { AppDeps } from '../lib/deps.js';
import type { Logger } from '../lib/logger.js';
import type { Guards } from '../middleware/guards.js';
import { authRouter } from './auth.js';
import { healthRouter } from './health.js';
import { meRouter } from './me.js';

export interface RouteContext {
  env: Env;
  guards: Guards;
  deps: AppDeps;
  logger: Logger;
}

/**
 * Nơi gắn mọi router dưới `/api/v1`, theo bảng endpoint api-spec.md §3. Mỗi story thêm một dòng, ví dụ:
 *   api.get('/me', ...ctx.guards.pendingOrActive, meHandler)                       // #5, US-AUTH-01
 *   api.use('/trips/:tripId/tasks', ...ctx.guards.tripMember, tasksRouter)         // #23–25, US-COLLAB-04
 *   api.use('/admin', ...ctx.guards.admin, adminRouter)                            // #30–31, US-ADMIN-01
 * Router con dùng `Router({ mergeParams: true })` để đọc `:tripId`.
 */
export function registerRoutes(api: Router, ctx: RouteContext): void {
  api.use(healthRouter(ctx.env));
  api.use(authRouter(ctx.deps, ctx.logger, ctx.guards)); // #2 công khai; #3–4 pendingOrActive
  api.use(meRouter(ctx.deps, ctx.guards)); // #5
}
