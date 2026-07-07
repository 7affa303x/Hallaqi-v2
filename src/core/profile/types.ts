export interface Profile {
  id: string;
  accountId: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  bio?: string;
  city: string;
  bookingsCount: number;
  favoritesCount: number;
  reviewsCount: number;
  createdAt: Date;
}

export interface ProfileService {
  getProfile(accountId: string): Promise<Profile | null>;
  updateProfile(profile: Partial<Profile>): Promise<Profile>;
  uploadAvatar(uri: string): Promise<string>;
}
