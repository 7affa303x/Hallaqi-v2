export interface Review {
  id: string;
  barberId: string;
  accountId: string;
  accountName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface RatingService {
  addReview(review: Omit<Review, 'id' | 'createdAt'>): Promise<Review>;
  getReviews(barberId: string): Promise<Review[]>;
  getAverageRating(barberId: string): Promise<number>;
  deleteReview(reviewId: string): Promise<void>;
}
