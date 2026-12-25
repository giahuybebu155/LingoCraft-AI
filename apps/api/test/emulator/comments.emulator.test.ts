import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { Timestamp } from 'firebase-admin/firestore';
import { describe, expect, it } from 'vitest';
import { COMMENT_LIMIT, COMMENT_MAX_LENGTH, type TripComment } from '@trekmate/shared';
import { createApp } from '../../src/create-app.js';
import { createFirebaseDeps } from '../../src/lib/deps.js';
import { firebaseAuth, firestore } from '../../src/lib/firebase-admin.js';
import { emulatorEnv, signIn } from './setup.js';

const env = emulatorEnv();
const db = firestore(env);
const app = createApp({ env, deps: createFirebaseDeps(env) });
const base = '/api/v1';
const password = randomUUID();

async function activeUser(displayName: string) {
  const email = `${randomUUID()}@example.test`;
  const { uid } = await firebaseAuth(env).createUser({ email, password });
  await firebaseAuth(env).setCustomUserClaims(uid, { status: 'active', role: 'user' });
  await db
    .collection('users')
    .doc(uid)
    .set({ uid, displayName, email, status: 'active', role: 'user' });
  return {
    uid,
    displayName,
    auth: { Authorization: 'Bearer ' + (await signIn(email, password)) },
  };
}

async function setupTrip() {
  const [owner, memberA, memberB, outsider] = await Promise.all([
    activeUser('An Tổ chức'),
    activeUser('Bình Thành viên'),
    activeUser('Chi Thành viên'),
    activeUser('Dũng Người ngoài'),
  ]);
  const { id } = (
    await request(app)
      .post(base + '/trips')
      .set(owner.auth)
      .send({
        name: 'Đà Lạt 3N2Đ',
        destination: 'Đà Lạt',
        startDate: '2028-06-01',
        endDate: '2028-06-03',
        travelerCount: 3,
      })
      .expect(201)
  ).body as { id: string };
  const path = `${base}/trips/${id}`;
  const { code } = (await request(app).post(`${path}/invites`).set(owner.auth).expect(201))
    .body as { code: string };
  for (const person of [memberA, memberB]) {
    await request(app).post(`${base}/invites/${code}/accept`).set(person.auth).expect(200);
  }
  return { id, path, owner, memberA, memberB, outsider };
}

describe('F-S2-07: API Bình luận trong chuyến (DEC-21)', () => {
  it('TC-COMMENT-01-01: chưa đăng nhập nhận 401; người ngoài chuyến nhận 403', async () => {
    const { path, outsider } = await setupTrip();
    const commentsPath = `${path}/comments`;

    await request(app).get(commentsPath).expect(401);
    await request(app).post(commentsPath).send({ text: 'Chào cả nhóm' }).expect(401);
    await request(app).delete(`${commentsPath}/c1`).expect(401);

    expect(
      (await request(app).get(commentsPath).set(outsider.auth).expect(403)).body.error.code,
    ).toBe('not-trip-member');
    expect(
      (
        await request(app)
          .post(commentsPath)
          .set(outsider.auth)
          .send({ text: 'Lẻn vào' })
          .expect(403)
      ).body.error.code,
    ).toBe('not-trip-member');
    expect(
      (await request(app).delete(`${commentsPath}/c1`).set(outsider.auth).expect(403)).body.error
        .code,
    ).toBe('not-trip-member');
  });

  it('TC-COMMENT-01-02: thành viên gửi và xem bình luận mới nhất trước, tên lấy từ phiên đăng nhập', async () => {
    const { path, owner, memberA } = await setupTrip();
    const commentsPath = `${path}/comments`;

    const first = (
      await request(app)
        .post(commentsPath)
        .set(owner.auth)
        .send({
          text: '  Nhớ mang áo ấm nhé!  ',
          authorId: memberA.uid,
          authorName: 'Tên giả mạo',
        })
        .expect(201)
    ).body as TripComment;
    expect(first).toMatchObject({
      authorId: owner.uid,
      authorName: owner.displayName,
      text: 'Nhớ mang áo ấm nhé!',
    });

    // Đảm bảo mốc thời gian bình luận sau lớn hơn rõ ràng
    await new Promise((r) => setTimeout(r, 15));
    const second = (
      await request(app)
        .post(commentsPath)
        .set(memberA.auth)
        .send({ text: 'Mình đã đặt vé xe rồi.' })
        .expect(201)
    ).body as TripComment;
    expect(second).toMatchObject({
      authorId: memberA.uid,
      authorName: memberA.displayName,
      text: 'Mình đã đặt vé xe rồi.',
    });

    const listed = (await request(app).get(commentsPath).set(memberA.auth).expect(200))
      .body as TripComment[];
    expect(listed.map((row) => row.id)).toEqual([second.id, first.id]);
    expect(listed[0]?.authorName).toBe('Bình Thành viên');
    expect(listed[1]?.authorName).toBe('An Tổ chức');
  });

  it('TC-COMMENT-01-03: từ chối bình luận rỗng, chỉ khoảng trắng hoặc vượt quá 500 ký tự', async () => {
    const { path, memberA } = await setupTrip();
    const commentsPath = `${path}/comments`;

    for (const bad of ['', '   ', 'a'.repeat(COMMENT_MAX_LENGTH + 1)]) {
      const res = await request(app)
        .post(commentsPath)
        .set(memberA.auth)
        .send({ text: bad })
        .expect(400);
      expect(res.body.error.code).toBe('validation-failed');
      expect(res.body.error.fields.text).toBeTruthy();
    }

    // Biên đúng 500 ký tự phải hợp lệ
    await request(app)
      .post(commentsPath)
      .set(memberA.auth)
      .send({ text: 'a'.repeat(COMMENT_MAX_LENGTH) })
      .expect(201);
  });

  it('TC-COMMENT-01-04: người viết và người tổ chức xoá được; thành viên khác nhận 403', async () => {
    const { path, owner, memberA, memberB } = await setupTrip();
    const commentsPath = `${path}/comments`;

    const c1 = (
      await request(app)
        .post(commentsPath)
        .set(memberA.auth)
        .send({ text: 'Bình luận 1' })
        .expect(201)
    ).body as TripComment;
    const c2 = (
      await request(app)
        .post(commentsPath)
        .set(memberA.auth)
        .send({ text: 'Bình luận 2' })
        .expect(201)
    ).body as TripComment;

    // Thành viên khác không phải tác giả hay người tổ chức → 403
    expect(
      (await request(app).delete(`${commentsPath}/${c1.id}`).set(memberB.auth).expect(403)).body
        .error.code,
    ).toBe('forbidden');

    // Chính tác giả xoá bình luận của mình → 204
    await request(app).delete(`${commentsPath}/${c1.id}`).set(memberA.auth).expect(204);

    // Người tổ chức xoá bình luận của thành viên khác → 204
    await request(app).delete(`${commentsPath}/${c2.id}`).set(owner.auth).expect(204);

    // Xoá bình luận không tồn tại → 404
    await request(app).delete(`${commentsPath}/${c2.id}`).set(owner.auth).expect(404);
    expect((await request(app).get(commentsPath).set(owner.auth).expect(200)).body).toEqual([]);
  });

  it('TC-COMMENT-01-05: chỉ trả tối đa 50 bình luận mới nhất theo thứ tự giảm dần', async () => {
    const { id, path, owner } = await setupTrip();
    const total = COMMENT_LIMIT + 5;
    const batch = db.batch();
    const baseMs = Date.UTC(2028, 5, 1, 0, 0, 0);
    for (let i = 1; i <= total; i++) {
      const ref = db.collection(`trips/${id}/comments`).doc(`c-${String(i).padStart(2, '0')}`);
      batch.set(ref, {
        id: ref.id,
        authorId: owner.uid,
        text: `Góp ý số ${i}`,
        createdAt: Timestamp.fromMillis(baseMs + i * 1000),
      });
    }
    await batch.commit();

    const rows = (await request(app).get(`${path}/comments`).set(owner.auth).expect(200))
      .body as TripComment[];
    expect(rows).toHaveLength(COMMENT_LIMIT);
    expect(rows[0]?.text).toBe(`Góp ý số ${total}`);
    expect(rows.at(-1)?.text).toBe(`Góp ý số ${total - COMMENT_LIMIT + 1}`);
  });

  it('TC-COMMENT-01-06: link chỉ để xem (/shared/:code) không trả bình luận', async () => {
    const { path, owner } = await setupTrip();
    const secretComment = 'Bình luận nội bộ riêng của nhóm';
    await request(app)
      .post(`${path}/comments`)
      .set(owner.auth)
      .send({ text: secretComment })
      .expect(201);

    const { code } = (await request(app).post(`${path}/share`).set(owner.auth).expect(201))
      .body as { code: string };

    const shared = (await request(app).get(`${base}/shared/${code}`).expect(200)).body as Record<
      string,
      unknown
    >;
    expect(shared).not.toHaveProperty('comments');
    expect(JSON.stringify(shared)).not.toContain(secretComment);
  });
});
