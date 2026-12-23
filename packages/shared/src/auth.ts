import { z } from 'zod';

/**
 * Quy tắc tài khoản và OTP dùng chung cho web và api.
 * Nguồn: US-AUTH-02, US-AUTH-03, giả định A-2 (03-requirements/open-decisions.md OPEN-02),
 * db-schema.md §3 `users` (displayName 2–50 ký tự), prototype AUTH-02 ("Ít nhất 8 ký tự").
 */
export const DISPLAY_NAME_MIN = 2;
export const DISPLAY_NAME_MAX = 50;
export const PASSWORD_MIN = 8;
/** Trần để chặn chuỗi quá dài; Firebase Auth không đặt trần thấp hơn. [PROP] */
export const PASSWORD_MAX = 128;

/** A-2: mã 6 chữ số, hết hạn 10 phút, sai 5 lần phải gửi mã mới, gửi lại sau 60 giây. */
export const OTP_LENGTH = 6;
export const OTP_TTL_MINUTES = 10;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_RESEND_SECONDS = 60;

/** Input của endpoint #2 `POST /auth/register` (api-spec.md §4). Trường lạ như `role` bị bỏ (BR-12). */
export const registerInputSchema = z.object({
  displayName: z
    .string({ error: 'Nhập tên hiển thị.' })
    .trim()
    .min(DISPLAY_NAME_MIN, `Tên hiển thị cần ít nhất ${DISPLAY_NAME_MIN} ký tự.`)
    .max(DISPLAY_NAME_MAX, `Tên hiển thị tối đa ${DISPLAY_NAME_MAX} ký tự.`),
  email: z
    .string({ error: 'Nhập email.' })
    .trim()
    .toLowerCase()
    .pipe(z.email('Email chưa đúng định dạng.')),
  password: z
    .string({ error: 'Nhập mật khẩu.' })
    .min(PASSWORD_MIN, `Mật khẩu cần ít nhất ${PASSWORD_MIN} ký tự.`)
    .max(PASSWORD_MAX, `Mật khẩu tối đa ${PASSWORD_MAX} ký tự.`),
});

export type RegisterInput = z.input<typeof registerInputSchema>;

/** Output `201` của `POST /auth/register`. */
export interface RegisterResponse {
  uid: string;
}
