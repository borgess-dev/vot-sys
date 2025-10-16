import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../contexts/AuthenticationContext';

export default function AdminRoute() {
  const auth = useAuth();

  if (auth?.userDetails && auth?.userDetails.role === 'ROLE_ADMIN') {
    return <Outlet />;
  } else {
    return <Navigate to="/auth/signin" />;
  }
}
