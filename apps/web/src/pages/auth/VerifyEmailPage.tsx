import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import {
  OTP_LENGTH,
  OTP_MAX_ATTEMPTS,
  OTP_RESEND_SECONDS,
  OTP_TTL_MINUTES,
  verifyOtpInputSchema,
  type ResendOtpResponse,
  type VerifyOtpResponse,
} from '@trekmate/shared';
import { api, ApiError } from '../../lib/api-client';
import { currentEmail, refreshToken } from '../../lib/session';
import type { VerifyEmailState } from './RegisterPage';

type Alert = { tone: 'error' | 'warning' | 'success'; text: string };

const TONE = {
  error: 'border-error text-error',
  warning: 'border-warning text-warning',
  success: 'border-success text-success',
} as const;

/**
 * AUTH-03 — Xác minh email (US-AUTH-03). Chữ theo 02-design-system/prototype/index.html AUTH-03.
 * Một ô nhập 6 số (thay 6 ô của prototype) để dán mã và tự điền `one-time-code` trên điện thoại.
 */
export function VerifyEmailPage() {
  const navigate = useNavigate();
  const state = (useLocation().state ?? null) as VerifyEmailState | null;
  const [email, setEmail] = useState<string | null>(state?.email ?? null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [code, setCode] = useState('');
  const [alert, setAlert] = useState<Alert | null>(
    state?.sendFailed
      ? {
          tone: 'warning',
          // US-AUTH-02-AC03: KHÔNG nói "đã gửi mã" khi email gửi lỗi
          text: 'Tài khoản đã được tạo nhưng chưa gửi được mã. Hãy bấm Gửi lại mã.',
        }
      : null,
  );
  // AC05: vừa gửi mã (đến từ đăng ký) → khoá Gửi lại 60 giây; server vẫn kiểm (otp-resend-too-soon)
  const [cooldown, setCooldown] = useState(
    state && !state.sendFailed && !state.resendReady ? OTP_RESEND_SECONDS : 0,
  );
  const [busy, setBusy] = useState<'verify' | 'resend' | null>(null);

  useEffect(() => {
    let active = true;
    currentEmail()
      .then((e) => {
        if (!active) return;
        if (e) setEmail(e);
        else setEmail(null);
        setSessionChecked(true);
      })
      .catch(() => active && setSessionChecked(true));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  function showError(error: unknown) {
    if (!(error instanceof ApiError)) throw error;
    const left = error.details?.attemptsLeft;
    switch (error.code) {
      case 'otp-invalid':
        // AC02
        setAlert({
          tone: 'error',
          text:
            left && left > 0
              ? `Mã không đúng. Bạn còn ${left} lần thử.`
              : `Bạn đã nhập sai ${OTP_MAX_ATTEMPTS} lần. Mã này không còn dùng được, hãy gửi mã mới.`,
        });
        break;
      case 'otp-expired': // AC03
        setAlert({ tone: 'warning', text: 'Mã đã hết hạn. Hãy gửi mã mới.' });
        break;
      case 'otp-attempts-exceeded': // AC04
        setAlert({
          tone: 'error',
          text: `Bạn đã nhập sai ${OTP_MAX_ATTEMPTS} lần. Mã này không còn dùng được, hãy gửi mã mới.`,
        });
        break;
      case 'otp-resend-too-soon': // AC05
        setCooldown(error.details?.retryAfterSec ?? OTP_RESEND_SECONDS);
        break;
      case 'unauthenticated':
      case 'session-expired':
        setEmail(null);
        setAlert({ tone: 'error', text: 'Phiên đăng nhập đã hết. Hãy đăng nhập lại để xác minh.' });
        break;
      default:
        setAlert({ tone: 'error', text: error.message });
    }
  }

  async function onVerify(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const parsed = verifyOtpInputSchema.safeParse({ code });
    if (!parsed.success) {
      setAlert({ tone: 'error', text: `Nhập đủ mã ${OTP_LENGTH} số.` });
      return;
    }
    setBusy('verify');
    try {
      await api<VerifyOtpResponse>('/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify(parsed.data),
      });
      await refreshToken(); // nhận claim active trước khi vào khu vực User
      navigate('/app/trips', { replace: true }); // AC01 → USER-01
    } catch (error) {
      showError(error);
    } finally {
      setBusy(null);
    }
  }

  async function onResend() {
    if (busy || cooldown > 0) return;
    setBusy('resend');
    try {
      const res = await api<ResendOtpResponse>('/auth/otp/resend', { method: 'POST' });
      setCode('');
      setAlert({ tone: 'success', text: 'Đã gửi mã mới. Kiểm tra hộp thư của bạn.' });
      setCooldown(res.retryAfterSec);
    } catch (error) {
      showError(error);
    } finally {
      setBusy(null);
    }
  }

  const signedOut = sessionChecked && !email;

  return (
    <main className="mx-auto flex min-h-dvh max-w-[440px] flex-col justify-center p-6">
      <Link to="/" className="text-brand text-sm font-semibold tracking-wide uppercase">
        TrekMate
      </Link>
      <h1 className="mt-6 text-[28px] leading-tight font-bold">Xác minh email</h1>

      {email && !state?.sendFailed && (
        <p className="text-ink-muted mt-2">
          Nhập mã {OTP_LENGTH} số đã gửi tới <b className="text-ink">{email}</b>. Mã có hiệu lực{' '}
          {OTP_TTL_MINUTES} phút.
        </p>
      )}

      <div aria-live="polite">
        {alert && (
          <p role="alert" className={`rounded-control mt-4 border p-3 ${TONE[alert.tone]}`}>
            {alert.text}
          </p>
        )}
      </div>

      {signedOut ? (
        <p className="text-ink-muted mt-4">
          Bạn cần đăng nhập để xác minh email.{' '}
          <Link to="/auth/login" className="text-brand font-semibold underline">
            Đăng nhập
          </Link>{' '}
          hoặc{' '}
          <Link to="/auth/register" className="text-brand font-semibold underline">
            Đăng ký
          </Link>
        </p>
      ) : (
        <>
          <form noValidate onSubmit={onVerify} className="mt-6 flex flex-col gap-4">
            <div>
              <label htmlFor="otp-code" className="font-medium">
                Mã OTP {OTP_LENGTH} số
              </label>
              <input
                id="otp-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={OTP_LENGTH}
                className="border-line bg-surface rounded-control focus:outline-brand mt-1 block min-h-11 w-full border px-3 text-center text-2xl tracking-[0.5em] focus:outline-2"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, OTP_LENGTH))}
              />
            </div>
            <button
              type="submit"
              disabled={busy !== null}
              className="bg-brand hover:bg-brand-hover rounded-control min-h-11 w-full px-4 font-semibold text-white disabled:opacity-60"
            >
              {busy === 'verify' ? 'Đang xác thực…' : 'Xác thực'}
            </button>
          </form>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-ink-muted text-sm" aria-live="polite">
              {cooldown > 0 ? `Gửi lại sau ${cooldown} giây` : ''}
            </span>
            <button
              type="button"
              onClick={onResend}
              disabled={cooldown > 0 || busy !== null}
              className="text-brand rounded-control min-h-11 px-3 font-semibold disabled:opacity-50"
            >
              {busy === 'resend' ? 'Đang gửi…' : 'Gửi lại mã'}
            </button>
          </div>
        </>
      )}
    </main>
  );
}
