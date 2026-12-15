import { Router } from 'express';
import type { HealthResponse } from '@trekmate/shared';
import type { Env } from '../config/env.js';

/** Endpoint #1 `GET /health` — US-SETUP-01-AC01, NFR-02 (giám sát uptime). Công khai. */
export function healthRouter(env: Env): Router {
  const router = Router();
  router.get('/health', (_req, res) => {
    const body: HealthResponse = {
      status: 'ok',
      service: 'trekmate-api',
      version: env.APP_VERSION,
      time: new Date().toISOString(),
    };
    res.json(body);
  });
  return router;
}
