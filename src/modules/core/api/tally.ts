import axios, {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

const { VITE_ENVIROMENT } = import.meta.env;

const tallyAPI = axios.create({
  baseURL:
    VITE_ENVIROMENT === 'DEV'
      ? import.meta.env.VITE_API_DEV_BASE_URL
      : import.meta.env.VITE_API_PROD_BASE_URL,
  withCredentials: true,
  timeout: 15000,
});

let isRefreshing = false;
let refreshPromise: Promise<AxiosResponse> | null = null;
let failedQueue: {
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
  config: InternalAxiosRequestConfig;
}[] = [];

function processQueue(error: AxiosError | null) {
  failedQueue.forEach(({ resolve, reject, config }) => {
    if (error) {reject(error);}
    else {resolve(tallyAPI(config));}
  });
  failedQueue = [];
}

tallyAPI.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const status = error.response?.status;

    if (
      originalRequest.url?.includes('/v1/auth/signin') ||
      originalRequest.url?.includes('/v1/auth/refresh') ||
      originalRequest.url?.includes('/v1/auth/logout')
    ) {
      return Promise.reject(error);
    }

    if (status !== 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      console.log("expirado")

      if (isRefreshing && refreshPromise) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject, config: originalRequest });
        });
      }

      isRefreshing = true;
      refreshPromise = tallyAPI.post('/v1/auth/refresh', null, { withCredentials: true });

      try {
        await refreshPromise;
        processQueue(null);
        return tallyAPI(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError as AxiosError);
        localStorage.removeItem('userDetails');
        window.location.href = '/auth/signin?sessionExpired=true';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
        refreshPromise = null;
      }
    }

    return Promise.reject(error);
  }
);

export default tallyAPI;
