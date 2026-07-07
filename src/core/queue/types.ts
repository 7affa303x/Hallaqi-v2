export interface QueueEntry {
  id: string;
  barberId: string;
  accountId: string;
  position: number;
  estimatedWaitMinutes: number;
  status: 'waiting' | 'in-progress' | 'completed';
  joinedAt: Date;
}

export interface QueueService {
  joinQueue(barberId: string, accountId: string): Promise<QueueEntry>;
  getQueueStatus(barberId: string, accountId: string): Promise<QueueEntry | null>;
  leaveQueue(entryId: string): Promise<void>;
  getQueueLength(barberId: string): Promise<number>;
}
