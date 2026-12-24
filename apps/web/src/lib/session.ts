import { ApiError, setTokenGetter } from './api-client';

/**
 * Phiên đăng nhập của SPA. Màn hình gọi các hàm ở đây, không import Firebase trực tiếp.
 * US-AUTH-01 bổ sung đăng nhập từ AUTH-01, đăng xuất, theo dõi phiên.
 */
const loadAuth = async () => (await import('./firebase')).auth;

/** Gắn ID token vào mọi lời gọi `api()` (api-spec §1). Gọi một lần ở main.tsx. */
export function initSession(): void {
  setTokenGetter(async () => {
    const auth = await loadAuth().catch(() => null);
    if (!auth?.currentUser) return null;
    try {
      return await auth.currentUser.getIdToken();
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === 'auth/network-request-failed')
        throw new ApiError('internal', 'Không thể kết nối. Hãy thử lại.', 0);
      const reason = code === 'auth/user-disabled' ? 'account-locked' : 'session-expired';
      window.dispatchEvent(new CustomEvent('session-error', { detail: reason }));
      throw new ApiError(reason, 'Phiên không còn hiệu lực.', 401);
    }
  });
}

export async function signInWithPassword(email: string, password: string): Promise<void> {
  const { signInWithEmailAndPassword } = await import('firebase/auth');
  await signInWithEmailAndPassword(await loadAuth(), email, password);
}

/** Email của phiên hiện tại, chờ SDK khôi phục phiên sau khi tải lại trang. */
export async function currentEmail(): Promise<string | null> {
  const auth = await loadAuth();
  await auth.authStateReady();
  return auth.currentUser?.email ?? null;
}

/** Lấy token mới để nhận claim vừa đổi (api-spec §4 #3: sau khi xác minh OTP). */
export async function refreshToken(): Promise<void> {
  await (await loadAuth()).currentUser?.getIdToken(true);
}

/** Kết quả đăng nhập AUTH-01, đã gom mã lỗi Firebase thành các nhánh màn hình cần. */
export type LoginResult = 'ok' | 'invalid' | 'locked' | 'too-many' | 'network';

/**
 * Đăng nhập bằng email + mật khẩu (US-AUTH-01). Firebase gộp sai email / sai mật khẩu thành
 * `auth/invalid-credential` khi bật Email Enumeration Protection; màn hình luôn báo chung (AC02).
 */
export async function login(email: string, password: string): Promise<LoginResult> {
  try {
    await signInWithPassword(email, password);
    return 'ok';
  } catch (error) {
    const code = (error as { code?: unknown } | null)?.code;
    switch (code) {
      case 'auth/user-disabled':
        return 'locked'; // AC04: Admin khoá = disable user (api-spec #31)
      case 'auth/too-many-requests':
        return 'too-many';
      case 'auth/network-request-failed':
        return 'network';
      default:
        return 'invalid';
    }
  }
}

export async function signOut(): Promise<void> {
  await (await loadAuth()).signOut();
}
