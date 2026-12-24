import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { loginInputSchema, type LoginInput, type MeResponse } from '@trekmate/shared';
import { api, ApiError } from '../../lib/api-client';
import { destination, remember } from '../../app/session';
import { safeNextPath } from '../../lib/next-path';
import { login } from '../../lib/session';
import type { VerifyEmailState } from './RegisterPage';

type Errors = Partial<Record<keyof LoginInput, string>>;

const inputClass =
  'border-line bg-surface rounded-control mt-1 block min-h-11 w-full border px-3 text-base ' +
  'focus:outline-brand focus:outline-2 aria-invalid:border-error';

/** Chữ chung cho sai email hoặc mật khẩu, không nói trường nào sai (AC02, prototype AUTH-01). */
const INVALID = 'Email hoặc mật khẩu không đúng.';

/** AUTH-01 — Đăng nhập (US-AUTH-01). Chữ hiển thị theo 02-design-system/prototype/index.html. */
export function LoginPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [alert, setAlert] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return; // AUTH-01-AC02: bấm lặp không gửi nhiều yêu cầu
    setAlert(null);
    const parsed = loginInputSchema.safeParse(form);
    if (!parsed.success) {
      // AUTH-01-AC01: lỗi tại trường, không gửi yêu cầu
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        next[issue.path[0] as keyof LoginInput] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const result = await login(parsed.data.email, parsed.data.password);
      if (result === 'locked') {
        navigate('/auth/account-status', { replace: true }); // AC04
        return;
      }
      if (result !== 'ok') {
        setAlert(
          result === 'invalid'
            ? INVALID
            : result === 'too-many'
              ? 'Bạn đã thử quá nhiều lần. Hãy đợi vài phút rồi thử lại.'
              : 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.',
        );
        return;
      }

      const me = await api<MeResponse>('/me');
      if (me.status === 'pending') {
        if (params.has('next')) remember(safeNextPath(params.get('next')));
        // AC03: chưa xác minh → AUTH-03, không vào USER-01
        navigate('/auth/verify-email', {
          replace: true,
          state: { email: parsed.data.email, resendReady: true } as VerifyEmailState,
        });
        return;
      }
      navigate(params.has('next') ? safeNextPath(params.get('next')) : destination(), {
        replace: true,
      }); // AC01
    } catch (error) {
      if (error instanceof ApiError && error.code === 'account-locked') {
        // SessionEvents đã xử lý đăng xuất và chuyển đến AUTH-05 cho mọi trang.
        return;
      }
      setAlert(
        error instanceof ApiError
          ? error.message
          : 'Hệ thống đang gặp sự cố. Vui lòng thử lại sau.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  const set = (field: keyof LoginInput) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <main className="mx-auto flex min-h-dvh max-w-[440px] flex-col justify-center p-6">
      <Link to="/" className="text-brand text-sm font-semibold tracking-wide uppercase">
        TrekMate
      </Link>
      <h1 className="mt-6 text-[28px] leading-tight font-bold">Đăng nhập</h1>
      <p className="text-ink-muted mt-2">Lập lịch trình và chia việc cho cả nhóm ở một nơi.</p>

      <div aria-live="polite">
        {alert && (
          <p role="alert" className="border-error text-error rounded-control mt-4 border p-3">
            {alert}
          </p>
        )}
      </div>

      <form noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
        <div>
          <label htmlFor="l-email" className="font-medium">
            Email
          </label>
          <input
            id="l-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            value={form.email}
            onChange={set('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'l-email-err' : undefined}
          />
          {errors.email && (
            <p id="l-email-err" className="text-error mt-1 text-sm">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="l-password" className="font-medium">
            Mật khẩu
          </label>
          <input
            id="l-password"
            type="password"
            autoComplete="current-password"
            className={inputClass}
            value={form.password}
            onChange={set('password')}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'l-password-err' : undefined}
          />
          {errors.password && (
            <p id="l-password-err" className="text-error mt-1 text-sm">
              {errors.password}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="bg-brand hover:bg-brand-hover rounded-control mt-2 min-h-11 w-full px-4 font-semibold text-white disabled:opacity-60"
        >
          {submitting ? 'Đang đăng nhập…' : 'Đăng nhập'}
        </button>
      </form>

      <Link to="/auth/forgot-password" className="text-brand mt-4 text-sm underline">
        Quên mật khẩu?
      </Link>
      <p className="text-ink-muted mt-4 text-sm">
        Chưa có tài khoản?{' '}
        <Link to="/auth/register" className="text-brand font-semibold underline">
          Đăng ký
        </Link>
      </p>
    </main>
  );
}
