import { initializeApp, type FirebaseOptions } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';

/**
 * Firebase JS SDK phía trình duyệt (software-architecture.md §3). Chỉ dùng cho phiên đăng nhập;
 * mọi thao tác ghi đi qua API (DEC-04). File này chỉ được nạp qua `lib/session.ts` (import động)
 * để SDK tách thành chunk riêng và test thay được bằng bản giả.
 */
function readConfig(): FirebaseOptions {
  const raw = import.meta.env.VITE_FIREBASE_CONFIG;
  if (raw) return JSON.parse(raw) as FirebaseOptions;
  if (import.meta.env.DEV) {
    // Máy mình chưa đặt config → project demo của Emulator, khớp FIREBASE_PROJECT_ID của API
    return { apiKey: 'demo-key', projectId: 'demo-trekmate', authDomain: 'localhost' };
  }
  throw new Error('Thiếu VITE_FIREBASE_CONFIG. Xem apps/web/.env.example.');
}

const config = readConfig();
export const auth = getAuth(initializeApp(config));

// Dev không có config thật → luôn dùng Emulator; có thể ép bằng VITE_FIREBASE_AUTH_EMULATOR_HOST
const emulatorHost =
  import.meta.env.VITE_FIREBASE_AUTH_EMULATOR_HOST ??
  (import.meta.env.DEV && !import.meta.env.VITE_FIREBASE_CONFIG ? '127.0.0.1:9099' : undefined);
if (emulatorHost) connectAuthEmulator(auth, `http://${emulatorHost}`, { disableWarnings: true });
