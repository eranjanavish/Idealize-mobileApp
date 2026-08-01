import { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { getToken, deleteToken } from '../utils/secureStore';

export const setupInterceptors = (apiClient: AxiosInstance) => {
  apiClient.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const token = await getToken();
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error: AxiosError) => {
      return Promise.reject(error);
    }
  );

  apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    async (error: AxiosError) => {
      if (error.response?.status === 401) {
        // Handle unauthorized access (e.g., token expired)
        // Clear token and maybe dispatch a global event to logout user
        await deleteToken();
        // Event emitter can be used here to notify the AuthContext, or AuthContext can check the token state.
      }
      return Promise.reject(error);
    }
  );
};
