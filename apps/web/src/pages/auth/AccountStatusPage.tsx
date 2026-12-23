import { Link } from 'react-router';

/**
 * AUTH-05 — Tài khoản bị khoá. Bản khung từ US-AUTH-01-AC04 (đăng nhập tài khoản bị khoá → tới đây).
 * US-AUTH-05 làm đủ: trạng thái hết phiên, lý do, đọc mã lỗi từ mọi màn hình.
 * Chữ theo 02-design-system/prototype/index.html AUTH-05 trạng thái locked.
 */
export function AccountStatusPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[440px] flex-col justify-center p-6">
      <h1 className="text-[28px] leading-tight font-bold">Tài khoản đã bị khoá</h1>
      <p className="mt-2">
        Tài khoản của bạn đã bị quản trị viên khoá. Bạn đã được đăng xuất khỏi mọi thiết bị.
      </p>
      <p className="text-ink-muted mt-2 text-sm">
        Lý do và cách liên hệ đã được gửi vào email của bạn.
      </p>
      <Link to="/auth/login" className="text-brand mt-6 font-semibold underline">
        Về trang đăng nhập
      </Link>
    </main>
  );
}
