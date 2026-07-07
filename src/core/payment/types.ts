export interface PaymentMethod {
  id: string;
  type: 'card' | 'cash' | 'wallet';
  last4?: string;
  brand?: string;
  expiryDate?: string;
  isDefault: boolean;
}

export interface PaymentTransaction {
  id: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: PaymentMethod;
  createdAt: Date;
}

export interface PaymentService {
  processPayment(bookingId: string, amount: number, methodId: string): Promise<PaymentTransaction>;
  getPaymentMethods(accountId: string): Promise<PaymentMethod[]>;
  addPaymentMethod(accountId: string, method: Omit<PaymentMethod, 'id'>): Promise<PaymentMethod>;
  refundPayment(transactionId: string): Promise<PaymentTransaction>;
}
