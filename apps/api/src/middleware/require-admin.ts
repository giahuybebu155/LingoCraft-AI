import type { RequestHandler } from 'express';
import { AppError } from '../lib/app-error.js';
import { currentUser } from './auth.js';

/** Middleware `requireAdmin` (api-spec.md §2). US-SETUP-02-AC03: vai trò user gọi API quản trị → 403. */
export const requireAdmin: RequestHandler = (_req, res, next) => {
  if (currentUser(res.locals).role !== 'admin') {
    next(new AppError('forbidden', 'Bạn không có quyền thực hiện thao tác này.'));
    return;
  }
  next();
};
