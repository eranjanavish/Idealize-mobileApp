import { useQuery } from '@tanstack/react-query';
import { homeApi } from '../api/homeApi';

export const useAnnouncements = () => {
  return useQuery({
    queryKey: ['announcements'],
    queryFn: homeApi.getAnnouncements,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useRecentApplications = () => {
  return useQuery({
    queryKey: ['recentApplications'],
    queryFn: homeApi.getRecentApplications,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useGreeting = (name: string): string => {
  const hour = new Date().getHours();
  let greeting = 'Good Morning';
  if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
  else if (hour >= 17) greeting = 'Good Evening';
  return `${greeting} ${name.split(' ')[0]} `;
};
