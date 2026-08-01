import { apiClient } from '../../../api/client';
import { LoginFormData, RegisterFormData } from '../types';

interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    nic: string;
  };
}

export const authApi = {
  login: async (data: LoginFormData): Promise<AuthResponse> => {
    // Mocked for now, will use apiClient later
    // const response = await apiClient.post('/auth/login', data);
    // return response.data;
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (data.email === 'test@test.com' && data.password === 'password') {
          resolve({
            token: 'mock-jwt-token-12345',
            user: { id: '1', name: 'Test User', email: data.email, nic: '123456789V' },
          });
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 1000);
    });
  },

  register: async (data: RegisterFormData): Promise<AuthResponse> => {
    // const response = await apiClient.post('/auth/register', data);
    // return response.data;

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock-jwt-token-register',
          user: { id: '2', name: data.fullName, email: data.email, nic: data.nic },
        });
      }, 1500);
    });
  },
};
