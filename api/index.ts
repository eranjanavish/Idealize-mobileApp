/**
 * Centralized API index.
 * Import all feature APIs from here so screens never import
 * from deep feature paths directly — only from this barrel.
 */
export { authApi } from '../features/auth/api/authApi';
export { homeApi } from '../features/home/api/homeApi';
export { servicesApi } from '../features/services/api/servicesApi';
export { applicationsApi } from '../features/applications/api/applicationsApi';
export { notificationsApi } from '../features/notifications/api/notificationsApi';
export { profileApi } from '../features/profile/api/profileApi';
export { aiApi } from '../features/ai/api/aiApi';
