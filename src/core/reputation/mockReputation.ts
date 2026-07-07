import { ReputationScore, ReputationService } from './types';

/**
 * TODO: Will implement full reputation engine during Development Phase.
 * Current Phase: Foundation Build
 * Complexity: HIGH
 * Dependencies: Backend scoring algorithm, anti-fraud detection
 */
export const mockReputationService: ReputationService = {
  async getReputation(accountId: string): Promise<ReputationScore> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      accountId,
      score: 85,
      level: 'gold',
      totalBookings: 12,
      completedBookings: 10,
      cancelledBookings: 2,
      noShowCount: 0,
      lastUpdated: new Date(),
    };
  },

  async updateReputation(accountId: string, action: 'booking' | 'completion' | 'cancellation' | 'no-show'): Promise<ReputationScore> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      accountId,
      score: 85,
      level: 'gold',
      totalBookings: 13,
      completedBookings: action === 'completion' ? 11 : 10,
      cancelledBookings: action === 'cancellation' ? 3 : 2,
      noShowCount: action === 'no-show' ? 1 : 0,
      lastUpdated: new Date(),
    };
  },
};
