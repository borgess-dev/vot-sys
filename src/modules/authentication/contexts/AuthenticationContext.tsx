import { createContext, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import axios from 'axios';
import type {
  AuthenticationContextPropTypes,
  AuthenticationProviderTypes,
} from '../types/AuthenticationPropTypes';
import type { SignInRequest, SignInResponse } from '../types/AuthAPITypes';
import { signInService } from '../services/SignInService';
import { logoutService } from '../services/LogoutService';

const AuthContext = createContext<AuthenticationContextPropTypes | null>(null);

const AuthProvider = ({ children }: AuthenticationProviderTypes) => {
  const [userDetails, setUserDetails] = useState<SignInResponse>(
    JSON.parse(localStorage.getItem('userDetails') ?? '{}'),
  );

  const navigate = useNavigate();

  const location = useLocation();

  const signIn = async (
    credentials: SignInRequest,
    callback: (message: string) => void,
  ) => {
    try {
      const response = await signInService(credentials);
      const userData = response.data;

      setUserDetails(userData);
      localStorage.setItem('userDetails', JSON.stringify(userData));

      if (userData.role === 'ROLE_ADMIN') {
        navigate('/dashboard');
      } else if (userData.role === 'ROLE_JUDGE') {
        navigate('/judge');
      } else if (userData.role === 'ROLE_SUPER') {
        navigate('/clients');
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        callback(err.response?.data.errors[0]);
      }
    }
  };

  const logout = async () => {
    setUserDetails({
      name: '',
      username: '',
      email: '',
      role: '',
      expiresAt: Date.now(),
    });
    localStorage.removeItem('userDetails');

    logoutService();
  };

  useEffect(() => {
    const storedUserDetails = localStorage.getItem('userDetails');

    if (storedUserDetails) {
      try {
        const parsedUser = JSON.parse(storedUserDetails);

        if (
          parsedUser.expiresAt &&
          Date.now() > parsedUser.expiresAt &&
          location.pathname !== '/auth/signin'
        ) {
          logout();
        }
      } catch (err) {
        console.error(err);
        logout();
      }
    } else if (!storedUserDetails && location.pathname !== '/auth/signin'){
      window.location.href = '/auth/signin';
    }
  }, [location.pathname]);

  return (
    <AuthContext.Provider value={{ userDetails, signIn, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  return useContext(AuthContext);
};
