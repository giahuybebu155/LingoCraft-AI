import type { RequestHandler } from 'express';
import type { z } from 'zod';
import { AppError } from '../lib/app-error.js';

/**
 * Middleware `validate` (api-spec.md §2): kiểm `req.body` bằng Zod schema từ packages/shared.
 * Sai → 400 `validation-failed` kèm `fields` (tên trường → thông báo) để FE hiện dưới từng trường.
 * Đúng → `req.body` được thay bằng dữ liệu đã parse (bỏ trường lạ nếu schema là z.object thường).
 */
export function validate(schema: z.ZodType): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body ?? {});
    if (result.success) {
      req.body = result.data;
      next();
      return;
    }
    const fields: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join('.') || '_';
      fields[key] ??= issue.message;
    }
    next(
      new AppError(
        'validation-failed',
        'Dữ liệu chưa hợp lệ. Kiểm tra lại các trường được đánh dấu.',
        { fields },
      ),
    );
  };
}
