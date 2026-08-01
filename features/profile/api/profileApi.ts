import { UserProfile, UpdateProfilePayload, ChangePasswordPayload } from '../types';

let MOCK_PROFILE: UserProfile = {
  id: '1',
  fullName: 'Eranjana Vishwajith',
  nic: '199512345678',
  email: 'eranjana@example.com',
  mobile: '0771234567',
  address: '45/A, Galle Road, Colombo 03, Western Province',
  memberSince: 'January 2025',
};

export const profileApi = {
  get: async (): Promise<UserProfile> => {
    return new Promise((resolve) => setTimeout(() => resolve({ ...MOCK_PROFILE }), 500));
  },

  update: async (payload: UpdateProfilePayload): Promise<UserProfile> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        MOCK_PROFILE = { ...MOCK_PROFILE, ...payload };
        resolve({ ...MOCK_PROFILE });
      }, 800);
    });
  },

  changePassword: async (_payload: ChangePasswordPayload): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (_payload.currentPassword === 'password') {
          resolve();
        } else {
          reject(new Error('Current password is incorrect'));
        }
      }, 800);
    });
  },
};
