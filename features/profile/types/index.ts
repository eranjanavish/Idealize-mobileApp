export interface UserProfile {
  id: string;
  fullName: string;
  nic: string;
  email: string;
  mobile: string;
  address: string;
  avatarUri?: string;
  memberSince: string;
}

export interface UpdateProfilePayload {
  fullName: string;
  mobile: string;
  address: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}
