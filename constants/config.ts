/**
 * Centralized app configuration.
 * All environment-specific values should live here.
 * In production, load these from a `.env` file using `expo-constants`
 * or `react-native-config`.
 */
export const CONFIG = {
  API_BASE_URL: 'https://api.govconnect.lk/v1',
  API_TIMEOUT_MS: 10_000,
  ENABLE_MOCK_API: true, // flip to false when backend is live
  APP_NAME: 'GovConnect',
  APP_VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@govconnect.lk',
  SUPPORT_PHONE: '1919',
};
