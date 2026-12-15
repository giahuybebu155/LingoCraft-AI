import type { RequestHandler } from 'express';
import { AppError } from '../lib/app-error.js';
import { AuthFailure, type AuthUser, type TokenVerifier } from '../lib/deps.js';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Locals {
      requestId?: string;
      user?: AuthUser;
    }
  }
}

const BEARER = /^Bearer\s+(\S+)$/i;

/**
 * Middleware `auth` (api-spec.md §2). US-SETUP-02-AC01: không có phiên → 401.
 * US-SETUP-02-AC02: tài khoản bị khoá (disabled) còn giữ token cũ → 403 `account-locked`.
 */
export function auth(verifier: TokenVerifier): RequestHandler {
  return async (req, res, next) => {
    const match = BEARER.exec(req.get('authorization') ?? '');
    if (!match?.[1]) {
      next(new AppError('unauthenticated', 'Bạn cần đăng nhập để tiếp tục.'));
      return;
    }
    try {
      res.locals.user = await verifier.verify(match[1]);
      next();
    } catch (error) {
      if (!(error instanceof AuthFailure)) {
        next(error);
        return;
      }
      switch (error.reason) {
        case 'disabled':
          next(new AppError('account-locked', 'Tài khoản của bạn đã bị khoá.'));
          return;
        case 'expired':
        case 'revoked':
          next(
            new AppError('session-expired', 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.'),
          );
          return;
        default:
          next(new AppError('unauthenticated', 'Bạn cần đăng nhập để tiếp tục.'));
      }
    }
  };
}

/** Lấy người gọi trong handler đứng sau `auth`. */
export function currentUser(locals: Express.Locals): AuthUser {
  if (!locals.user) throw new Error('currentUser() dùng khi chưa qua middleware auth');
  return locals.user;
}
