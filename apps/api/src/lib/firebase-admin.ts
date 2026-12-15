import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import type { Env } from '../config/env.js';

/**
 * Khởi tạo Firebase Admin SDK một lần cho cả process (Vercel giữ process giữa các request).
 * Có FIREBASE_AUTH_EMULATOR_HOST / FIRESTORE_EMULATOR_HOST trong môi trường thì SDK tự nối Emulator.
 */
export function getFirebaseApp(env: Env): App {
  const existing = getApps()[0];
  if (existing) return existing;
  if (env.FIREBASE_SERVICE_ACCOUNT) {
    const account = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT) as Parameters<typeof cert>[0];
    return initializeApp({ credential: cert(account) });
  }
  return initializeApp({ projectId: env.FIREBASE_PROJECT_ID });
}

export const firebaseAuth = (env: Env) => getAuth(getFirebaseApp(env));
export const firestore = (env: Env) => getFirestore(getFirebaseApp(env));
