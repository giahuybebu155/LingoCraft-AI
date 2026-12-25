import type { Router, Response } from 'express';
import { commentSchema } from '@trekmate/shared';
import { firestore } from '../lib/firebase-admin.js';
import { currentUser } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { commentService } from '../services/comments.js';
import type { RouteContext } from './index.js';

/** Bình luận trong chuyến (F-S2-07, DEC-21). */
export function commentRoutes(api: Router, { env, guards }: RouteContext) {
  const { tripMember } = guards;
  const service = (tripId: string, res: Response) =>
    commentService(firestore(env).collection('trips').doc(tripId), currentUser(res.locals).uid);

  api.get('/trips/:tripId/comments', ...tripMember, async (req, res) => {
    res.json(await service(req.params.tripId, res).list());
  });

  api.post('/trips/:tripId/comments', ...tripMember, validate(commentSchema), async (req, res) => {
    res.status(201).json(await service(req.params.tripId, res).create(req.body));
  });

  api.delete('/trips/:tripId/comments/:commentId', ...tripMember, async (req, res) => {
    await service(req.params.tripId, res).remove(req.params.commentId);
    res.sendStatus(204);
  });
}
