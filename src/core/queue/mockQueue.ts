import { QueueEntry, QueueService } from './types';

/**
 * TODO: Will be implemented during Development Phase.
 * Current Phase: Foundation Build
 * Complexity: HIGH
 * Dependencies: Real-time backend (WebSockets/Firebase), Live queue management
 */
export const mockQueueService: QueueService = {
  async joinQueue(barberId: string, accountId: string): Promise<QueueEntry> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      id: 'queue_' + Date.now(),
      barberId,
      accountId,
      position: 3,
      estimatedWaitMinutes: 25,
      status: 'waiting',
      joinedAt: new Date(),
    };
  },

  async getQueueStatus(barberId: string, accountId: string): Promise<QueueEntry | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return null;
  },

  async leaveQueue(entryId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 400));
  },

  async getQueueLength(barberId: string): Promise<number> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return 5;
  },
};
