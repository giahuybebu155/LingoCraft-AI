import { useEffect, useState, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import type { MeResponse } from '@trekmate/shared';
import { api, ApiError } from '../lib/api-client';
import { currentEmail, signOut } from '../lib/session';

type Gate =
  | { kind: 'loading' }
  | { kind: 'ok' }
  | { kind: 'redirect'; to: string; state?: unknown }
  | { kind: 'error'; message: string };

/**
 * Bọc các route `/app/*` (quyền User). Chưa đăng nhập → AUTH-01 kèm `next` (US-AUTH-01-AC01);
 * pending → AUTH-03 (AC03); bị khoá → AUTH-05 (AC04). Chỉ để điều hướng: API vẫn kiểm quyền.
 */
export function RequireActive({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [gate, setGate] = useState<Gate>({ kind: 'loading' });

  useEffect(() => {
    let active = true;
    const done = (g: Gate) => active && setGate(g);
    const here = location.pathname + location.search;
    (async () => {
      const email = await currentEmail();
      if (!email)
        return done({ kind: 'redirect', to: `/auth/login?next=${encodeURIComponent(here)}` });
      const me = await api<MeResponse>('/me');
      if (me.status === 'pending') {
        return done({
          kind: 'redirect',
          to: '/auth/verify-email',
          state: { email, resendReady: true },
        });
      }
      done({ kind: 'ok' });
    })().catch(async (error: unknown) => {
      if (error instanceof ApiError && error.code === 'account-locked') {
        await signOut().catch(() => undefined);
        return done({ kind: 'redirect', to: '/auth/account-status' });
      }
      if (
        error instanceof ApiError &&
        (error.code === 'unauthenticated' || error.code === 'session-expired')
      ) {
        return done({ kind: 'redirect', to: `/auth/login?next=${encodeURIComponent(here)}` });
      }
      done({
        kind: 'error',
        message:
          error instanceof ApiError
            ? error.message
            : 'Hệ thống đang gặp sự cố. Vui lòng thử lại sau.',
      });
    });
    return () => {
      active = false;
    };
  }, [location.pathname, location.search]);

  if (gate.kind === 'ok') return children;
  if (gate.kind === 'redirect') return <Navigate to={gate.to} state={gate.state} replace />;
  return (
    <main className="mx-auto max-w-[1200px] p-6" aria-busy={gate.kind === 'loading'}>
      {gate.kind === 'loading' ? (
        <p className="text-ink-muted" role="status">
          Đang tải…
        </p>
      ) : (
        <p role="alert" className="text-error">
          {gate.message}
        </p>
      )}
    </main>
  );
}
