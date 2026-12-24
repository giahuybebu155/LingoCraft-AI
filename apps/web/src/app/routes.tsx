import { ProfilePage, AdminPage } from '../pages/user/AccountPage';
import { Route, Routes } from 'react-router';
import { AccountStatusPage } from '../pages/auth/AccountStatusPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { VerifyEmailPage } from '../pages/auth/VerifyEmailPage';
import { HomePage } from '../pages/home/HomePage';
import { RequireActive } from './RequireActive';
import { NotFoundPage } from '../pages/sys/NotFoundPage';
import { SessionEvents } from './session';
import { NewTripPage, InvitePage, PreferencesPage, TripsPage } from '../pages/user/TripsPage';
import { lazy, Suspense } from 'react';
import { Loading } from '../components/ui';
const RecoveryPage = lazy(() =>
  import('../pages/auth/RecoveryPage').then((m) => ({ default: m.RecoveryPage })),
);
const TripPage = lazy(() =>
  import('../pages/trip/TripPage').then((m) => ({ default: m.TripPage })),
);
const OverviewPage = lazy(() =>
  import('../pages/trip/TripPage').then((m) => ({ default: m.OverviewPage })),
);
const MembersPage = lazy(() =>
  import('../pages/trip/TripPage').then((m) => ({ default: m.MembersPage })),
);
const TasksPage = lazy(() =>
  import('../pages/trip/TasksPage').then((m) => ({ default: m.TasksPage })),
);
const AIPage = lazy(() =>
  import('../pages/trip/ItineraryPage').then((m) => ({ default: m.AIPage })),
);
const ItineraryPage = lazy(() =>
  import('../pages/trip/ItineraryPage').then((m) => ({ default: m.ItineraryPage })),
);
const BudgetPage = lazy(() =>
  import('../pages/trip/BudgetPage').then((m) => ({ default: m.BudgetPage })),
);
const ExpensesPage = lazy(() =>
  import('../pages/trip/BudgetPage').then((m) => ({ default: m.ExpensesPage })),
);
const SettlementPage = lazy(() =>
  import('../pages/trip/BudgetPage').then((m) => ({ default: m.SettlementPage })),
);
const QRPage = lazy(() => import('../pages/trip/BudgetPage').then((m) => ({ default: m.QRPage })));
const MapPage = lazy(() => import('../pages/trip/MapPage').then((m) => ({ default: m.MapPage })));
export function AppRoutes() {
  return (
    <>
      <SessionEvents />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />
          <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
          <Route path="/auth/account-status" element={<AccountStatusPage />} />
          <Route path="/auth/forgot-password" element={<RecoveryPage />} />
          <Route element={<RequireActive />}>
            <Route path="/invite/:token" element={<InvitePage />} />
            <Route path="/app/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/users" element={<AdminPage />} />
            <Route path="/admin/audit" element={<AdminPage audit />} />
            <Route path="/app/preferences" element={<PreferencesPage />} />
            <Route path="/app/trips" element={<TripsPage />} />
            <Route path="/app/trips/new" element={<NewTripPage />} />
            <Route path="/app/trips/:tripId" element={<TripPage />}>
              <Route index element={<OverviewPage />} />
              <Route path="budget" element={<BudgetPage />} />
              <Route path="budget/setup" element={<BudgetPage setup />} />
              <Route path="expenses" element={<ExpensesPage />} />
              <Route path="settlement" element={<SettlementPage />} />
              <Route path="settlement/:index/qr" element={<QRPage />} />
              <Route path="map" element={<MapPage />} />
              <Route path="members" element={<MembersPage />} />
              <Route path="tasks" element={<TasksPage />} />
              <Route path="itinerary" element={<ItineraryPage />} />
              <Route path="ai" element={<AIPage />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
