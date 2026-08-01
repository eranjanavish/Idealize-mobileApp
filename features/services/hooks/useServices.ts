import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { servicesApi } from '../api/servicesApi';
import { ServiceCategory } from '../types';

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: servicesApi.getAll,
    staleTime: 10 * 60 * 1000, // Services rarely change
  });
};

export const useServiceById = (id: string) => {
  return useQuery({
    queryKey: ['service', id],
    queryFn: () => servicesApi.getById(id),
    staleTime: 10 * 60 * 1000,
    enabled: !!id,
  });
};

export const useFilteredServices = (category: ServiceCategory, searchQuery: string) => {
  const { data: services, isLoading, error, refetch } = useServices();

  const filtered = useMemo(() => {
    if (!services) return [];
    return services.filter((service) => {
      const matchesCategory = category === 'All' || service.category === category;
      const matchesSearch =
        searchQuery.trim() === '' ||
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [services, category, searchQuery]);

  return { services: filtered, isLoading, error, refetch };
};
