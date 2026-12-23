import { Route, Routes } from 'react-router';
import { AccountStatusPage } from '../pages/auth/AccountStatusPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { VerifyEmailPage } from '../pages/auth/VerifyEmailPage';
import { HomePage } from '../pages/home/HomePage';
import { TripsPage } from '../pages/user/TripsPage';
import { RequireActive } from './RequireActive';
import { NotFoundPage } from '../pages/sys/NotFoundPage';

/** Mỗi Screen ID một route (02-design-system/prototype-screens.md). Thêm route trong story của màn hình. */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/register" element={<RegisterPage />} />
      <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
      <Route path="/auth/account-status" element={<AccountStatusPage />} />
      <Route
        path="/app/trips"
        element={
          <RequireActive>
            <TripsPage />
          </RequireActive>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
