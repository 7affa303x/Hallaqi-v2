import { Message, Conversation, MessagingService } from './types';

/**
 * TODO: Will implement real-time messaging during Development Phase.
 * Current Phase: Foundation Build
 * Complexity: HIGH
 * Dependencies: WebSocket server, Firebase Cloud Messaging, Chat UI
 */
export const mockMessagingService: MessagingService = {
  async getConversations(accountId: string): Promise<Conversation[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },

  async getMessages(conversationId: string): Promise<Message[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [];
  },

  async sendMessage(conversationId: string, senderId: string, content: string): Promise<Message> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      id: 'msg_' + Date.now(),
      conversationId,
      senderId,
      senderName: 'أحمد',
      content,
      createdAt: new Date(),
      read: false,
    };
  },

  async markAsRead(messageId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 200));
  },
};
