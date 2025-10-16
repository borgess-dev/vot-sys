import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import {
  FluentProvider,
  webLightTheme,
  Toaster,
} from '@fluentui/react-components';
import { BrowserRouter } from 'react-router';
import AuthProvider from './modules/authentication/contexts/AuthenticationContext.tsx';
import App from './App.tsx';
import ClientProvider from './modules/core/api/ClientProvider.tsx';

export const GLOBAL_TOASTER_ID = 'global-app-toaster';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FluentProvider theme={webLightTheme}>
      <ClientProvider>
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
        <Toaster toasterId={GLOBAL_TOASTER_ID} position="bottom-end" />
      </ClientProvider>
    </FluentProvider>
  </StrictMode>,
);
