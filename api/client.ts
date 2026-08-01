import axios from 'axios';
import { setupInterceptors } from './interceptors';

// In a real app, this should be in an environment variable like process.env.EXPO_PUBLIC_API_URL
const BASE_URL = 'https://api.govconnect.example.com/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Apply interceptors
setupInterceptors(apiClient);
