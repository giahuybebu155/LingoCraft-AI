import type { Preferences } from './mvp.js';
import type { AccountRole, AccountStatus } from './domain.js';

/** Kiểu request/response theo 04-architecture/api-spec.md. Thêm dần theo từng story. */
export const API_BASE_PATH = '/api/v1';

/** Endpoint #1 `GET /health` — US-SETUP-01. */
export interface HealthResponse {
  status: 'ok';
  service: 'trekmate-api';
  version: string;
  time: string;
}

/** Endpoint #5 `GET /me` — US-AUTH-01, US-AUTH-05. `status`, `role` lấy từ custom claim (nguồn sự thật). */
export interface MeResponse extends Partial<Preferences> {
  phone?: string;
  avatarUrl?: string;
  uid: string;
  email: string | null;
  displayName: string | null;
  status: AccountStatus;
  role: AccountRole;
}
