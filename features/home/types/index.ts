import { ApplicationStatus } from '../../../components/StatusChip';

export interface Announcement {
  id: string;
  title: string;
  description: string;
  backgroundColor: string;
}

export interface QuickService {
  id: string;
  title: string;
  description: string;
  route: string;
}

export interface RecentApplication {
  id: string;
  serviceName: string;
  submittedDate: string;
  status: ApplicationStatus;
}
