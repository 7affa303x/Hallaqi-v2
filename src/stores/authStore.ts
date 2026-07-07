import { create } from 'zustand';
import { Account } from '../core/account/types';
import { mockAccountService } from '../core/account/mockAccount';

interface AuthState {
  account: Account | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (phone: string) => Promise<{ success: boolean; message: string }>;
  verifyOTP: (phone: string, code: string) => Promise<boolean>;
  logout: () => Promise<void>;
  setAccount: (account: Account | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  account: null,
  token: null,
  isLoading: false,
  isAuthenticated: false,

  login: async (phone: string) => {
    set({ isLoading: true });
    try {
      const result = await mockAccountService.login(phone);
      set({ isLoading: false });
      return result;
    } catch (error) {
      set({ isLoading: false });
      return { success: false, message: 'حدث خطأ' };
    }
  },

  verifyOTP: async (phone: string, code: string) => {
    set({ isLoading: true });
    try {
      const result = await mockAccountService.verifyOTP(phone, code);
      set({ 
        account: result.account, 
        token: result.token, 
        isAuthenticated: true,
        isLoading: false 
      });
      return true;
    } catch (error) {
      set({ isLoading: false });
      return false;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    await mockAccountService.logout();
    set({ account: null, token: null, isAuthenticated: false, isLoading: false });
  },

  setAccount: (account) => set({ account, isAuthenticated: !!account }),
}));
