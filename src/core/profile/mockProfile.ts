import { Profile, ProfileService } from './types';

/**
 * Mock implementation of ProfileService for Foundation Build.
 * TODO: Will be replaced with real backend API during Development Phase.
 */
const mockProfile: Profile = {
  id: 'prof_001',
  accountId: 'acc_001',
  name: 'أحمد',
  phone: '+213 555 123 456',
  email: 'ahmed@example.com',
  avatar: undefined,
  bio: 'عميل مميز في حلاقي',
  city: 'الجزائر العاصمة',
  bookingsCount: 12,
  favoritesCount: 5,
  reviewsCount: 3,
  createdAt: new Date('2026-01-15'),
};

export const mockProfileService: ProfileService = {
  async getProfile(accountId: string): Promise<Profile | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { ...mockProfile, accountId };
  },

  async updateProfile(profile: Partial<Profile>): Promise<Profile> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ...mockProfile, ...profile };
  },

  async uploadAvatar(uri: string): Promise<string> {
    /**
     * TODO: Will implement image upload during Development Phase.
     * Current Phase: Foundation Build
     * Complexity: MEDIUM
     * Dependencies: Expo ImagePicker, Backend storage (S3/Firebase Storage)
     */
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return 'https://placeholder.com/avatar.jpg';
  },
};
