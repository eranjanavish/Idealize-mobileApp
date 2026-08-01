import { Application, ApplicationSubmission } from '../types';

const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'app-001',
    serviceId: 'birth-certificate',
    serviceName: 'Birth Certificate (Copy)',
    submittedDate: '28 Jul 2026',
    status: 'Processing',
    referenceNumber: 'GC-2026-001',
    formData: {},
    timeline: [
      { id: 't1', title: 'Application Submitted', description: 'Your application has been received.', date: '28 Jul 2026', completed: true },
      { id: 't2', title: 'Under Review', description: 'Application is being reviewed by the department.', date: '29 Jul 2026', completed: true },
      { id: 't3', title: 'Verification', description: 'Documents are being verified.', date: '30 Jul 2026', completed: false },
      { id: 't4', title: 'Approved / Rejected', description: 'Final decision will be communicated.', date: 'Pending', completed: false },
    ],
  },
  {
    id: 'app-002',
    serviceId: 'vehicle-revenue-licence',
    serviceName: 'Vehicle Revenue Licence',
    submittedDate: '20 Jul 2026',
    status: 'Approved',
    referenceNumber: 'GC-2026-002',
    formData: {},
    timeline: [
      { id: 't1', title: 'Application Submitted', description: 'Your application has been received.', date: '20 Jul 2026', completed: true },
      { id: 't2', title: 'Under Review', description: 'Application was reviewed.', date: '21 Jul 2026', completed: true },
      { id: 't3', title: 'Verification', description: 'Documents verified successfully.', date: '22 Jul 2026', completed: true },
      { id: 't4', title: 'Approved', description: 'Your revenue licence has been approved. Download below.', date: '23 Jul 2026', completed: true },
    ],
  },
];

export const applicationsApi = {
  getAll: async (): Promise<Application[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_APPLICATIONS), 600));
  },

  getById: async (id: string): Promise<Application | undefined> => {
    return new Promise((resolve) =>
      setTimeout(() => resolve(MOCK_APPLICATIONS.find((a) => a.id === id)), 400)
    );
  },

  submit: async (data: ApplicationSubmission): Promise<{ referenceNumber: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const ref = `GC-2026-${Math.floor(Math.random() * 9000) + 1000}`;
        resolve({ referenceNumber: ref });
      }, 2000);
    });
  },
};
