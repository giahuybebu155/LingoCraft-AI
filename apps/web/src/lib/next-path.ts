/**
 * Đường dẫn nội bộ được phép quay lại sau đăng nhập (US-AUTH-01-AC01).
 * Chỉ nhận đường dẫn bắt đầu bằng một `/` (chặn `//evil.com`, `https://…`) và không trỏ về `/auth/*`.
 */
export function safeNextPath(next: string | null | undefined): string {
  const fallback = '/app/trips';
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.startsWith('/\\')) {
    return fallback;
  }
  if (next === '/auth' || next.startsWith('/auth/')) return fallback;
  return next;
}
