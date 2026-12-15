import { describe, expect, it, vi } from 'vitest';
import { ApiError, api, setTokenGetter } from '../src/lib/api-client';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe('api-client', () => {
  it('TC-WEB-API-01: gắn Bearer token khi có', async () => {
    setTokenGetter(async () => 'tok-123');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(json({ ok: true }));
    await api('/me');
    const headers = fetchSpy.mock.calls[0]![1]!.headers as Headers;
    expect(headers.get('Authorization')).toBe('Bearer tok-123');
    expect(fetchSpy.mock.calls[0]![0]).toBe('/api/v1/me');
    setTokenGetter(async () => null);
  });

  it('TC-WEB-API-02: lỗi đúng dạng → ApiError giữ code và extra', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      json({ error: { code: 'otp-invalid', message: 'Sai mã', attemptsLeft: 1 } }, 400),
    );
    const err = await api<never>('/auth/otp/verify', { method: 'POST', body: '{}' }).catch(
      (e: unknown) => e as ApiError,
    );
    expect(err).toBeInstanceOf(ApiError);
    expect(err).toMatchObject({ code: 'otp-invalid', status: 400 });
    expect(err.details?.attemptsLeft).toBe(1);
  });

  it('TC-WEB-API-03: mã lỗi lạ hoặc mất mạng → internal', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json({ error: { code: 'weird' } }, 500));
    await expect(api('/x')).rejects.toMatchObject({ code: 'internal', status: 500 });
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('offline'));
    await expect(api('/x')).rejects.toMatchObject({ code: 'internal', status: 0 });
  });
});
