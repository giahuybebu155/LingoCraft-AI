import { z } from 'zod';

/** Quy tắc bình luận trong chuyến (F-S2-07, DEC-21). */
export const COMMENT_MAX_LENGTH = 500;
export const COMMENT_LIMIT = 50;

export const commentSchema = z.object({
  text: z
    .string('Không được bỏ trống.')
    .trim()
    .min(1, 'Nhập nội dung bình luận.')
    .max(COMMENT_MAX_LENGTH, `Bình luận tối đa ${COMMENT_MAX_LENGTH} ký tự.`),
});

export type CommentInput = z.infer<typeof commentSchema>;

export interface TripComment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl?: string;
  text: string;
  createdAt: string;
}
