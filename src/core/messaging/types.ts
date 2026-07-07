export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: Date;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participantNames: string[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: Date;
}

export interface MessagingService {
  getConversations(accountId: string): Promise<Conversation[]>;
  getMessages(conversationId: string): Promise<Message[]>;
  sendMessage(conversationId: string, senderId: string, content: string): Promise<Message>;
  markAsRead(messageId: string): Promise<void>;
}
