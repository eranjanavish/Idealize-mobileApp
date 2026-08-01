import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { applicationsApi } from '../api/applicationsApi';
import { ApplicationSubmission } from '../types';

export const useApplications = () => {
  return useQuery({
    queryKey: ['applications'],
    queryFn: applicationsApi.getAll,
    staleTime: 2 * 60 * 1000,
  });
};

export const useApplication = (id: string) => {
  return useQuery({
    queryKey: ['application', id],
    queryFn: () => applicationsApi.getById(id),
    enabled: !!id,
  });
};

export const useSubmitApplication = (onSuccess?: (referenceNumber: string) => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ApplicationSubmission) => applicationsApi.submit(data),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      onSuccess?.(result.referenceNumber);
    },
    onError: (error: any) => {
      Alert.alert('Submission Failed', error.message || 'Failed to submit application. Please try again.');
    },
  });
};
