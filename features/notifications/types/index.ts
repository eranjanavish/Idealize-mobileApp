export type NotificationType =
  | 'approval'
  | 'rejection'
  | 'payment'
  | 'appointment'
  | 'announcement'
  | 'update';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  timestamp: string;        // ISO string
  isRead: boolean;
  referenceId?: string;     // application ID to deep-link to
  actionLabel?: string;     // CTA text e.g. "View Application"
}
