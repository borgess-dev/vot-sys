import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../contexts/AuthenticationContext';

export default function ProtectedRoute() {
  const auth = useAuth();

  if (auth?.userDetails.role) {
    if (auth?.userDetails.role === 'ROLE_ADMIN') {
      return <Navigate to="/dashboard" />;
    } else if (auth?.userDetails.role === 'ROLE_JUDGE') {
      return <Navigate to="/judge" />;
    } else if (auth?.userDetails.role === 'ROLE_SUPER') {
      return <Navigate to="/clients" />;
    } else {
      return <Navigate to="/auth/signin" />
    }
  }

  return <Outlet />;
}
