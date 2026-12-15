import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { AppError } from '../src/lib/app-error.js';
import { errorHandler } from '../src/middleware/error-handler.js';
import { requestId } from '../src/middleware/request-id.js';
import { testApp } from './helpers.js';

const silent = { log: () => {} };

function appThatThrows(error: unknown) {
  const app = express();
  app.use(requestId);
  app.get('/boom', () => {
    throw error;
  });
  app.use(errorHandler(silent));
  return app;
}

describe('Định dạng lỗi (api-spec.md §1, §5)', () => {
  it('TC-API-ERR-01: route lạ → 404 not-found đúng dạng { error: { code, message } }', async () => {
    const res = await request(testApp()).get('/api/v1/khong-co');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: { code: 'not-found', message: expect.any(String) } });
  });

  it('TC-API-ERR-02: AppError → đúng HTTP status và extra', async () => {
    const res = await request(
      appThatThrows(new AppError('otp-invalid', 'Mã không đúng.', { attemptsLeft: 2 })),
    ).get('/boom');
    expect(res.status).toBe(400);
    expect(res.body.error).toEqual({
      code: 'otp-invalid',
      message: 'Mã không đúng.',
      attemptsLeft: 2,
    });
  });

  it('TC-API-ERR-03: lỗi lạ → 500 internal, không lộ message gốc hay stack trace', async () => {
    const res = await request(appThatThrows(new Error('db password=secret'))).get('/boom');
    expect(res.status).toBe(500);
    expect(res.body.error.code).toBe('internal');
    expect(JSON.stringify(res.body)).not.toContain('secret');
    expect(JSON.stringify(res.body)).not.toContain('at ');
  });

  it('TC-API-ERR-04: body JSON hỏng → 400 validation-failed', async () => {
    const res = await request(testApp())
      .post('/api/v1/health')
      .set('Content-Type', 'application/json')
      .send('{"a":');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('validation-failed');
  });
});
