import { PaymentMethod, PaymentTransaction, PaymentService } from './types';

/**
 * TODO: Will implement payment integration during Development Phase.
 * Current Phase: Foundation Build
 * Complexity: HIGH
 * Dependencies: Payment gateway (Stripe/PayPal/Local), PCI compliance, Backend integration
 */
export const mockPaymentService: PaymentService = {
  async processPayment(bookingId: string, amount: number, methodId: string): Promise<PaymentTransaction> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return {
      id: 'pay_' + Date.now(),
      bookingId,
      amount,
      currency: 'DZD',
      status: 'completed',
      method: {
        id: methodId,
        type: 'cash',
        isDefault: true,
      },
      createdAt: new Date(),
    };
  },

  async getPaymentMethods(accountId: string): Promise<PaymentMethod[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [
      {
        id: 'pm_001',
        type: 'cash',
        isDefault: true,
      },
    ];
  },

  async addPaymentMethod(accountId: string, method: Omit<PaymentMethod, 'id'>): Promise<PaymentMethod> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { ...method, id: 'pm_' + Date.now() };
  },

  async refundPayment(transactionId: string): Promise<PaymentTransaction> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      id: transactionId,
      bookingId: 'bk_001',
      amount: 600,
      currency: 'DZD',
      status: 'refunded',
      method: { id: 'pm_001', type: 'cash', isDefault: true },
      createdAt: new Date(),
    };
  },
};
