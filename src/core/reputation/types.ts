export interface ReputationScore {
  accountId: string;
  score: number;
  level: 'bronze' | 'silver' | 'gold' | 'platinum';
  totalBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  noShowCount: number;
  lastUpdated: Date;
}

export interface ReputationService {
  getReputation(accountId: string): Promise<ReputationScore>;
  updateReputation(accountId: string, action: 'booking' | 'completion' | 'cancellation' | 'no-show'): Promise<ReputationScore>;
}
