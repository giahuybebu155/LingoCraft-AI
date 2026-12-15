import type { RequestHandler } from 'express';
import { AppError } from '../lib/app-error.js';
import type { TripAccessInfo, TripReader } from '../lib/deps.js';
import { currentUser } from './auth.js';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Locals {
      trip?: TripAccessInfo;
    }
  }
}

/**
 * Middleware `tripAccess(level)` (api-spec.md §2) cho route có `:tripId`.
 * US-SETUP-02-AC04: không phải thành viên → 403 `not-trip-member`, message không chứa tên chuyến.
 * Chuyến không tồn tại cũng trả `not-trip-member` để không dò được tripId nào có thật (DEC-12).
 */
export function tripAccess(level: 'member' | 'organizer', trips: TripReader): RequestHandler {
  return async (req, res, next) => {
    try {
      const { uid } = currentUser(res.locals);
      const tripId = req.params.tripId;
      const trip = typeof tripId === 'string' && tripId ? await trips.getAccessInfo(tripId) : null;
      if (!trip || !trip.memberIds.includes(uid)) {
        next(new AppError('not-trip-member', 'Bạn không có quyền xem chuyến đi này.'));
        return;
      }
      if (level === 'organizer' && trip.organizerId !== uid) {
        next(
          new AppError(
            'not-trip-organizer',
            'Chỉ người tổ chức chuyến đi mới làm được thao tác này.',
          ),
        );
        return;
      }
      res.locals.trip = trip;
      next();
    } catch (error) {
      next(error);
    }
  };
}
