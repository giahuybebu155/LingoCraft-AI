import { createHash, randomInt, timingSafeEqual } from 'node:crypto';
import {
  OTP_LENGTH,
  OTP_MAX_ATTEMPTS,
  OTP_RESEND_SECONDS,
  OTP_TTL_MINUTES,
} from '@trekmate/shared';

/** Document `otpCodes/{uid}` (db-schema.md §3). Không bao giờ lưu mã gốc. */
export interface OtpRecord {
  codeHash: string;
  expiresAt: Date;
  attemptsLeft: number;
  lastSentAt: Date;
}

/** Mã 6 chữ số ngẫu nhiên bằng CSPRNG, giữ số 0 ở đầu (A-2). */
export function generateOtp(): string {
  return randomInt(0, 10 ** OTP_LENGTH)
    .toString()
    .padStart(OTP_LENGTH, '0');
}

/**
 * Băm mã kèm uid, để cùng một mã ở hai tài khoản cho hai giá trị băm khác nhau.
 * Không gian mã chỉ 10^6 nên an toàn dựa vào giới hạn 5 lần thử và hạn 10 phút (A-2), không dựa vào hàm băm.
 */
export function hashOtp(uid: string, code: string): string {
  return createHash('sha256').update(`${uid}:${code}`).digest('hex');
}

/** So sánh thời gian hằng định, dùng cho US-AUTH-03 `/auth/otp/verify`. */
export function otpMatches(uid: string, code: string, codeHash: string): boolean {
  const a = Buffer.from(hashOtp(uid, code), 'hex');
  const b = Buffer.from(codeHash, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}

export function newOtpRecord(uid: string, code: string, now: Date): OtpRecord {
  return {
    codeHash: hashOtp(uid, code),
    expiresAt: new Date(now.getTime() + OTP_TTL_MINUTES * 60_000),
    attemptsLeft: OTP_MAX_ATTEMPTS,
    lastSentAt: now,
  };
}

/** Kết quả một lần nhập mã (endpoint #3, US-AUTH-03-AC01…AC04). */
export type OtpAttemptResult =
  | { kind: 'ok' }
  | { kind: 'invalid'; attemptsLeft: number }
  | { kind: 'expired' }
  | { kind: 'exceeded' };

/**
 * Hàm thuần: tính kết quả và document mới, để AccountStore chạy trong transaction (chống đoán song song).
 * `next = null` → xoá document; `'keep'` → không ghi.
 * Sai lần thứ 5 → giữ document với `attemptsLeft = 0` thay vì xoá ngay, để lần thứ 6 báo đúng
 * "đã sai 5 lần" (AC04) chứ không lẫn với "mã hết hạn" [PROP, api-spec §4 #3].
 */
export function evaluateOtpAttempt(
  record: OtpRecord | null,
  uid: string,
  code: string,
  now: Date,
): { result: OtpAttemptResult; next: OtpRecord | null | 'keep' } {
  if (!record) return { result: { kind: 'expired' }, next: 'keep' };
  if (record.attemptsLeft <= 0) return { result: { kind: 'exceeded' }, next: 'keep' };
  if (now.getTime() >= record.expiresAt.getTime()) {
    return { result: { kind: 'expired' }, next: 'keep' };
  }
  if (otpMatches(uid, code, record.codeHash)) return { result: { kind: 'ok' }, next: null };
  const attemptsLeft = record.attemptsLeft - 1;
  return { result: { kind: 'invalid', attemptsLeft }, next: { ...record, attemptsLeft } };
}

/** Số giây còn phải chờ trước khi được gửi lại (A-2: 60 giây). 0 = gửi được. */
export function resendWaitSeconds(record: OtpRecord | null, now: Date): number {
  if (!record) return 0;
  const elapsed = (now.getTime() - record.lastSentAt.getTime()) / 1000;
  return Math.max(0, Math.ceil(OTP_RESEND_SECONDS - elapsed));
}
