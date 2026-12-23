import type { RegisterResponse } from '@trekmate/shared';
import { AppError } from '../../lib/app-error.js';
import { EmailInUse, type AppDeps } from '../../lib/deps.js';
import type { Logger } from '../../lib/logger.js';
import { generateOtp, newOtpRecord } from '../otp/otp.js';

export interface RegisterCommand {
  displayName: string;
  email: string;
  password: string;
}

/**
 * Endpoint #2 `POST /auth/register` (api-spec.md §4, sơ đồ software-architecture.md §4.1).
 * Thứ tự: Auth user → claim pending/user → users/{uid} → otpCodes/{uid} → gửi email.
 */
export async function registerAccount(
  deps: Pick<AppDeps, 'accounts' | 'mailer'>,
  logger: Logger,
  input: RegisterCommand,
  now: Date = new Date(),
): Promise<RegisterResponse> {
  const { accounts, mailer } = deps;

  let uid: string;
  try {
    uid = await accounts.createAuthUser(input);
  } catch (error) {
    if (error instanceof EmailInUse) {
      // AC02: không tạo tài khoản mới, báo tại trường email
      throw new AppError('email-already-in-use', 'Email này đã có tài khoản.', {
        fields: { email: 'Email này đã có tài khoản.' },
      });
    }
    throw error;
  }

  const code = generateOtp();
  try {
    // AC04, BR-12: vai trò luôn do server đặt, không đọc từ request
    await accounts.setClaims(uid, { status: 'pending', role: 'user' });
    await accounts.createProfile(uid, { email: input.email, displayName: input.displayName });
    await accounts.saveOtp(uid, newOtpRecord(uid, code, now));
  } catch (error) {
    // Không để lại tài khoản dở dang (có Auth user mà thiếu claim hoặc hồ sơ), để người dùng đăng ký lại được
    await accounts.deleteAccount(uid);
    throw error;
  }

  try {
    await mailer.sendOtp(input.email, input.displayName, code);
  } catch (error) {
    // AC03: tài khoản vẫn giữ (api-spec §4). Xoá mã chưa gửi được để US-AUTH-03 cho gửi lại ngay,
    // không phải chờ 60 giây cho một mã người dùng chưa từng nhận.
    await accounts.deleteOtp(uid).catch(() => undefined);
    logger.log('warn', 'Gửi email OTP thất bại', {
      uid,
      error: error instanceof Error ? error.message : String(error),
    });
    throw new AppError(
      'email-send-failed',
      'Tài khoản đã tạo nhưng chưa gửi được email xác minh. Hãy thử gửi lại mã.',
    );
  }

  logger.log('info', 'Đăng ký tài khoản pending', { uid });
  return { uid };
}
