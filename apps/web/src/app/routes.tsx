import { Route, Routes } from 'react-router';
import { HomePage } from '../pages/home/HomePage';
import { NotFoundPage } from '../pages/sys/NotFoundPage';

/** Mỗi Screen ID một route (02-design-system/prototype-screens.md). Thêm route trong story của màn hình. */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
