/** Kiểu request/response theo 04-architecture/api-spec.md. Thêm dần theo từng story. */
export const API_BASE_PATH = '/api/v1';

/** Endpoint #1 `GET /health` — US-SETUP-01. */
export interface HealthResponse {
  status: 'ok';
  service: 'trekmate-api';
  version: string;
  time: string;
}
