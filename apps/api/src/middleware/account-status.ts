import type { RequestHandler } from 'express';
import { AppError } from '../lib/app-error.js';
import { currentUser } from './auth.js';

/**
 * Middleware `accountStatus` (api-spec.md §2), đặt ngay sau `auth`.
 * `locked` → 403 `account-locked` (US-SETUP-02-AC02). `pending` chỉ được qua khi route cho phép
 * (`/auth/otp/*`, `GET /me`), còn lại → 403 `account-pending`.
 */
export function accountStatus(options: { allowPending?: boolean } = {}): RequestHandler {
  return (_req, res, next) => {
    const user = currentUser(res.locals);
    if (user.status === 'locked') {
      next(new AppError('account-locked', 'Tài khoản của bạn đã bị khoá.'));
      return;
    }
    if (user.status === 'pending' && !options.allowPending) {
      next(new AppError('account-pending', 'Bạn cần xác minh email trước khi tiếp tục.'));
      return;
    }
    next();
  };
}
