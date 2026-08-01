import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/authApi';
import { useAuthContext } from '../../../store/authContext';
import { LoginFormData, RegisterFormData } from '../types';
import { Alert } from 'react-native';

export const useLogin = () => {
  const { login } = useAuthContext();

  return useMutation({
    mutationFn: (data: LoginFormData) => authApi.login(data),
    onSuccess: (data) => {
      login(data.token, data.user);
    },
    onError: (error: any) => {
      Alert.alert('Login Failed', error.message || 'An error occurred during login');
    },
  });
};

export const useRegister = () => {
  const { login } = useAuthContext();

  return useMutation({
    mutationFn: (data: RegisterFormData) => authApi.register(data),
    onSuccess: (data) => {
      login(data.token, data.user);
    },
    onError: (error: any) => {
      Alert.alert('Registration Failed', error.message || 'An error occurred during registration');
    },
  });
};
