import type { RequestHandler } from 'express';
import type { AppDeps } from '../lib/deps.js';
import { accountStatus } from './account-status.js';
import { auth } from './auth.js';
import { requireAdmin } from './require-admin.js';
import { tripAccess } from './trip-access.js';

/**
 * Bộ middleware kiểm quyền đã ghép đúng thứ tự api-spec.md §2, ứng với cột "Quyền" của bảng endpoint §3.
 * Router chỉ chọn một bộ, không tự ghép lại để khỏi quên bước.
 */
export interface Guards {
  /** Quyền "Pending, User": chỉ `/auth/otp/*` và `GET /me`. */
  pendingOrActive: RequestHandler[];
  /** Quyền "User". */
  user: RequestHandler[];
  /** Quyền "Admin". */
  admin: RequestHandler[];
  /** Quyền "Member" — route phải có `:tripId`. */
  tripMember: RequestHandler[];
  /** Quyền "Organizer" — route phải có `:tripId`. */
  tripOrganizer: RequestHandler[];
}

export function createGuards(deps: AppDeps): Guards {
  const verify = auth(deps.verifier);
  return {
    pendingOrActive: [verify, accountStatus({ allowPending: true })],
    user: [verify, accountStatus()],
    admin: [verify, accountStatus(), requireAdmin],
    tripMember: [verify, accountStatus(), tripAccess('member', deps.trips)],
    tripOrganizer: [verify, accountStatus(), tripAccess('organizer', deps.trips)],
  };
}
