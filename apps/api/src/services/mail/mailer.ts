import nodemailer from 'nodemailer';
import { OTP_TTL_MINUTES } from '@trekmate/shared';
import type { Env } from '../../config/env.js';

/** Gửi email từ API (ADR-04, DEC-10: Gmail SMTP qua Nodemailer). Test thay bằng bản giả. */
export interface Mailer {
  /** Ném lỗi khi không gửi được; service đổi thành `email-send-failed`. */
  sendOtp(to: string, displayName: string, code: string): Promise<void>;
}

export function otpEmail(displayName: string, code: string) {
  const subject = `TrekMate: mã xác minh ${code}`;
  const text = [
    `Chào ${displayName},`,
    '',
    `Mã xác minh email TrekMate của bạn là: ${code}`,
    `Mã có hiệu lực ${OTP_TTL_MINUTES} phút. Không chia sẻ mã này cho ai.`,
    '',
    'Nếu bạn không đăng ký TrekMate, hãy bỏ qua email này.',
  ].join('\n');
  return { subject, text };
}

/**
 * Có đủ SMTP_* → gửi thật. Không có và NODE_ENV=development → in mã ra terminal để chạy thử với Emulator
 * (chỉ máy mình; env.ts bắt buộc SMTP_* ở production nên nhánh này không chạy trên Vercel).
 */
function transportFor(env: Env) {
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    requireTLS: true,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}
export async function deliver(env: Env, email: string, subject: string, text: string) {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS || !env.MAIL_FROM)
    throw new Error('SMTP chưa cấu hình');
  await transportFor(env).sendMail({ from: env.MAIL_FROM, to: email, subject, text });
}
export function createMailer(env: Env): Mailer {
  if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && env.MAIL_FROM) {
    const transport = transportFor(env);
    const from = env.MAIL_FROM;
    return {
      async sendOtp(to, displayName, code) {
        await transport.sendMail({ from, to, ...otpEmail(displayName, code) });
      },
    };
  }
  return {
    async sendOtp(to, _displayName, code) {
      if (env.NODE_ENV !== 'development') throw new Error('SMTP chưa cấu hình');
      // Cố ý dùng console thay vì logger: dòng này chỉ để dev đọc mã, không vào log hệ thống (NFR-12).
      console.info(`[dev-mailer] Mã OTP cho ${to}: ${code}`);
    },
  };
}
