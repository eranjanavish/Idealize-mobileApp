import { Announcement, RecentApplication } from '../types';

// Mock data — swap these for real API calls once the backend is ready.

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'New Passport Regulations 2026',
    description: 'Effective August 1st, all new passport applicants must present a digital photo.',
    backgroundColor: '#1E40AF',
  },
  {
    id: '2',
    title: 'Vehicle Revenue Licence Due',
    description: 'Renew your vehicle revenue licence online before July 31 to avoid penalties.',
    backgroundColor: '#9333EA',
  },
  {
    id: '3',
    title: 'Tax Payment Reminder',
    description: 'Quarterly income tax deadline is approaching. File your returns by August 15.',
    backgroundColor: '#0F766E',
  },
  {
    id: '4',
    title: 'Disaster Alert — Heavy Rainfall',
    description: 'Met Department warns of heavy rainfall in Western Province. Stay safe.',
    backgroundColor: '#B91C1C',
  },
];

export const MOCK_RECENT_APPLICATIONS: RecentApplication[] = [
  {
    id: '1',
    serviceName: 'Birth Certificate (Copy)',
    submittedDate: '28 Jul 2026',
    status: 'Processing',
  },
  {
    id: '2',
    serviceName: 'Vehicle Revenue Licence',
    submittedDate: '20 Jul 2026',
    status: 'Approved',
  },
  {
    id: '3',
    serviceName: 'Passport Application',
    submittedDate: '10 Jul 2026',
    status: 'Pending',
  },
];

export const homeApi = {
  getAnnouncements: async (): Promise<Announcement[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_ANNOUNCEMENTS), 600);
    });
  },
  getRecentApplications: async (): Promise<RecentApplication[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_RECENT_APPLICATIONS), 800);
    });
  },
};
