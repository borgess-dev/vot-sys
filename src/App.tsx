import { Navigate, Route, Routes } from 'react-router';
import './App.css';
import AuthenticationLayout from './modules/authentication/layouts/AuthenticationLayout';
import LoginForm from './modules/authentication/forms/LoginForm';
import InviteForm from './modules/authentication/forms/InviteForm';
import SignUpForm from './modules/authentication/forms/SignUpForm';
import RecoveryForm from './modules/authentication/forms/RecoveryForm';
import ProtectedRoute from './modules/authentication/components/ProtectedRoute';
import NotFoundPage from './modules/core/pages/NotFoundPage';
import SuperRoute from './modules/authentication/components/SuperRoute';
import TallyLayout from './modules/core/layouts/TallyLayout';
import ClientCompaniesPage from './modules/clientCompanies/pages/ClientCompaniesPage';
import PlansPage from './modules/plans/pages/PlansPage';
import CommonRoute from './modules/authentication/components/CommonRoute';

function App() {
  return (
    <>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route element={<AuthenticationLayout />} path="auth">
            <Route index element={<Navigate to="signin" replace />} />
            <Route element={<LoginForm />} path="signin"></Route>
            <Route element={<InviteForm />} path="invite"></Route>
            <Route element={<SignUpForm />} path="signup"></Route>
            <Route element={<RecoveryForm />} path="recovery"></Route>
          </Route>
        </Route>

        <Route element={<SuperRoute />}>
          <Route element={<TallyLayout />}>
            <Route element={<ClientCompaniesPage />} path="clients" />
            <Route element={<PlansPage />} path="plans" />
          </Route>
        </Route>

        <Route element={<CommonRoute />}>
          <Route element={<NotFoundPage />} path="*" />
        </Route>
      </Routes>
    </>
  );
}

export default App;
