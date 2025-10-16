import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../contexts/AuthenticationContext';

export default function SuperRoute() {
  const auth = useAuth();

  if (auth?.userDetails.role === 'ROLE_SUPER') {
    return <Outlet />;
  } else {
    return <Navigate to="/auth/signin" />;
  }
}
