import { Link, useSearchParams } from 'react-router';
import { destination } from '../../app/session';

/** AUTH-05, AC01–02. */
export function AccountStatusPage() {
  const [params] = useSearchParams();
  const expired = params.get('reason') === 'expired';
  return (
    <main className="wrap">
      <section className="card stack narrow">
        <h1>{expired ? 'Phiên đăng nhập đã hết hạn' : 'Tài khoản đã bị khoá'}</h1>
        <p>
          {expired
            ? 'Đăng nhập lại để quay về trang bạn đang xem.'
            : 'Vui lòng kiểm tra email thông báo hoặc liên hệ quản trị viên TrekMate để được hỗ trợ.'}
        </p>
        <Link
          className="btn"
          to={expired ? '/auth/login?next=' + encodeURIComponent(destination()) : '/auth/login'}
        >
          Về trang đăng nhập
        </Link>
      </section>
    </main>
  );
}
