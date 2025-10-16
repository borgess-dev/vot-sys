import type React from 'react';
import type { SignInRequest, SignInResponse } from './AuthAPITypes';

export type AuthScreenContainerPropTypes = {
  children: React.ReactNode;
};

export type AuthContainerPropTypes = {
  spacing: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
};

export type AuthenticationContextPropTypes = {
  userDetails: SignInResponse;
  signIn: (
    credentials: SignInRequest,
    callback: (message: string) => void,
  ) => Promise<void>;
  logout: () => Promise<void>;
};

export type AuthenticationProviderTypes = {
  children: React.JSX.Element | React.JSX.Element[] | null;
};
