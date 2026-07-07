import { Review, RatingService } from './types';

const mockReviews: Review[] = [
  {
    id: 'rev_001',
    barberId: 'barb_001',
    accountId: 'acc_001',
    accountName: 'أحمد',
    rating: 5,
    comment: 'خدمة ممتازة ومحترفة',
    createdAt: new Date('2026-06-15'),
  },
  {
    id: 'rev_002',
    barberId: 'barb_001',
    accountId: 'acc_002',
    accountName: 'محمد',
    rating: 4,
    comment: 'جيد جداً، أنصح به',
    createdAt: new Date('2026-06-10'),
  },
];

export const mockRatingService: RatingService = {
  async addReview(review: Omit<Review, 'id' | 'createdAt'>): Promise<Review> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const newReview: Review = { ...review, id: 'rev_' + Date.now(), createdAt: new Date() };
    mockReviews.push(newReview);
    return newReview;
  },

  async getReviews(barberId: string): Promise<Review[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockReviews.filter((r) => r.barberId === barberId);
  },

  async getAverageRating(barberId: string): Promise<number> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const reviews = mockReviews.filter((r) => r.barberId === barberId);
    if (reviews.length === 0) return 0;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  },

  async deleteReview(reviewId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const index = mockReviews.findIndex((r) => r.id === reviewId);
    if (index > -1) mockReviews.splice(index, 1);
  },
};
