import { Notification } from '../types';

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-001',
    type: 'approval',
    title: '✅ Application Approved',
    body: 'Your Vehicle Revenue Licence renewal (Ref: GC-2026-002) has been approved. You can now download your certificate.',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    isRead: false,
    referenceId: 'app-002',
    actionLabel: 'View Application',
  },
  {
    id: 'notif-002',
    type: 'update',
    title: '🔄 Application Under Review',
    body: 'Your Birth Certificate application (Ref: GC-2026-001) is currently under review by the Registrar General\'s Department.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    isRead: false,
    referenceId: 'app-001',
    actionLabel: 'Track Status',
  },
  {
    id: 'notif-003',
    type: 'announcement',
    title: '📢 New Passport Regulations 2026',
    body: 'Effective August 1st, all new passport applicants must present a digital photograph. Physical photos will no longer be accepted.',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    isRead: false,
  },
  {
    id: 'notif-004',
    type: 'payment',
    title: '💳 Payment Required',
    body: 'A government fee of LKR 3,500 is due for your Passport application. Please complete payment within 48 hours to avoid cancellation.',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    isRead: true,
    actionLabel: 'Pay Now',
  },
  {
    id: 'notif-005',
    type: 'appointment',
    title: '📅 Appointment Reminder',
    body: 'You have a scheduled appointment at the Department of Immigration and Emigration tomorrow at 9:00 AM. Please bring your original NIC.',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    isRead: true,
    actionLabel: 'View Details',
  },
  {
    id: 'notif-006',
    type: 'rejection',
    title: '❌ Additional Documents Required',
    body: 'Your Land Deed registration requires additional documentation. Please upload the approved survey plan from the Survey Department.',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    isRead: true,
    actionLabel: 'Update Application',
  },
  {
    id: 'notif-007',
    type: 'announcement',
    title: '⚠️ System Maintenance Notice',
    body: 'GovConnect will be undergoing scheduled maintenance on Saturday, August 2nd from 2:00 AM to 5:00 AM. Services may be temporarily unavailable.',
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    isRead: true,
  },
];

// In-memory read state (would be persisted in a real app via backend or SecureStore)
let notificationsState = [...MOCK_NOTIFICATIONS];

export const notificationsApi = {
  getAll: async (): Promise<Notification[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([...notificationsState]), 600));
  },

  markAsRead: async (id: string): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        notificationsState = notificationsState.map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        );
        resolve();
      }, 200);
    });
  },

  markAllAsRead: async (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        notificationsState = notificationsState.map((n) => ({ ...n, isRead: true }));
        resolve();
      }, 300);
    });
  },
};
