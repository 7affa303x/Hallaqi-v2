import { Account, AccountService } from './types';

/**
 * Mock implementation of AccountService for Foundation Build.
 * TODO: Will be replaced with real backend API during Development Phase.
 */
export const mockAccountService: AccountService = {
  async login(phone: string): Promise<{ success: boolean; message: string }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (phone.length < 10) {
      return { success: false, message: 'رقم الهاتف غير صالح' };
    }

    return { success: true, message: 'تم إرسال رمز التحقق' };
  },

  async verifyOTP(phone: string, code: string): Promise<{ token: string; account: Account }> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (code !== '123456') {
      throw new Error('رمز التحقق غير صحيح');
    }

    const account: Account = {
      id: 'acc_001',
      phone,
      createdAt: new Date(),
      status: 'active',
    };

    return { token: 'mock_token_' + Date.now(), account };
  },

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
  },

  async getCurrentAccount(): Promise<Account | null> {
    // Simulate no persisted session in Foundation Build
    return null;
  },
};
