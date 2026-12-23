import { Route, Routes } from 'react-router';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { VerifyEmailPage } from '../pages/auth/VerifyEmailPage';
import { HomePage } from '../pages/home/HomePage';
import { TripsPage } from '../pages/user/TripsPage';
import { NotFoundPage } from '../pages/sys/NotFoundPage';

/** Mỗi Screen ID một route (02-design-system/prototype-screens.md). Thêm route trong story của màn hình. */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth/register" element={<RegisterPage />} />
      <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
      <Route path="/app/trips" element={<TripsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
