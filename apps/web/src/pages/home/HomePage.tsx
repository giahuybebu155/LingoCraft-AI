import { useEffect, useState } from 'react';
import type { HealthResponse } from '@trekmate/shared';
import { Link } from 'react-router';
import { api } from '../../lib/api-client';

type ApiState = { kind: 'loading' } | { kind: 'ok'; version: string } | { kind: 'error' };

/**
 * Trang khởi động của US-SETUP-01 (AC01): chứng minh SPA chạy và gọi được API.
 * Sẽ được thay bằng AUTH-01 (US-AUTH-01) ở story sau.
 */
export function HomePage() {
  const [state, setState] = useState<ApiState>({ kind: 'loading' });

  useEffect(() => {
    let active = true;
    api<HealthResponse>('/health')
      .then((h) => active && setState({ kind: 'ok', version: h.version }))
      .catch(() => active && setState({ kind: 'error' }));
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-dvh max-w-[1200px] flex-col justify-center gap-6 p-6">
      <div className="rounded-panel bg-surface border-line border p-6 shadow-sm">
        <p className="text-brand text-sm font-semibold tracking-wide uppercase">TrekMate</p>
        <h1 className="mt-2 text-[28px] leading-tight font-bold">Lên kế hoạch du lịch nhóm</h1>
        <p className="text-ink-muted mt-2">
          Khung dự án cho Sprint 1. Màn hình đăng nhập (AUTH-01) sẽ thay trang này.
        </p>
        <p className="mt-4 text-sm" role="status" aria-live="polite">
          {state.kind === 'loading' && <span className="text-ink-muted">Đang kiểm tra API…</span>}
          {state.kind === 'ok' && (
            <span className="text-success font-semibold">
              API hoạt động · phiên bản {state.version}
            </span>
          )}
          {state.kind === 'error' && (
            <span className="text-error font-semibold">Không kết nối được API</span>
          )}
        </p>
        {/* PUB-01-AC01: người chưa đăng nhập đi tới đăng ký */}
        <Link
          to="/auth/register"
          className="bg-brand hover:bg-brand-hover rounded-control mt-6 inline-flex min-h-11 items-center px-4 font-semibold text-white"
        >
          Bắt đầu
        </Link>
      </div>
    </main>
  );
}
