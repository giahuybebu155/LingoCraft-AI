import { Link, useLocation } from 'react-router';
import { OTP_TTL_MINUTES } from '@trekmate/shared';
import type { VerifyEmailState } from './RegisterPage';

/**
 * AUTH-03 — Xác minh email. Bản khung từ US-AUTH-02: chỉ hiện đúng thông báo sau khi đăng ký.
 * US-AUTH-03 thêm ô nhập mã, nút Xác thực, Gửi lại mã (endpoint #3, #4) và đăng nhập bằng Firebase SDK.
 */
export function VerifyEmailPage() {
  const state = (useLocation().state ?? null) as VerifyEmailState | null;

  return (
    <main className="mx-auto flex min-h-dvh max-w-[440px] flex-col justify-center p-6">
      <Link to="/" className="text-brand text-sm font-semibold tracking-wide uppercase">
        TrekMate
      </Link>
      <h1 className="mt-6 text-[28px] leading-tight font-bold">Xác minh email</h1>
      {!state ? (
        <p className="text-ink-muted mt-2">
          Chưa có email cần xác minh.{' '}
          <Link to="/auth/register" className="text-brand font-semibold underline">
            Đăng ký
          </Link>
        </p>
      ) : state.sendFailed ? (
        // US-AUTH-02-AC03: KHÔNG nói "đã gửi mã" khi email gửi lỗi
        <p role="alert" className="border-warning text-warning rounded-control mt-4 border p-3">
          Tài khoản đã được tạo nhưng chưa gửi được mã tới <b>{state.email}</b>. Hãy gửi lại mã.
        </p>
      ) : (
        <p className="text-ink-muted mt-2">
          Nhập mã 6 số đã gửi tới <b className="text-ink">{state.email}</b>. Mã có hiệu lực{' '}
          {OTP_TTL_MINUTES} phút.
        </p>
      )}
    </main>
  );
}
