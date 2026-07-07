export interface Account {
  id: string;
  phone: string;
  email?: string;
  createdAt: Date;
  status: 'active' | 'suspended' | 'pending';
}

export interface AccountService {
  login(phone: string): Promise<{ success: boolean; message: string }>;
  verifyOTP(phone: string, code: string): Promise<{ token: string; account: Account }>;
  logout(): Promise<void>;
  getCurrentAccount(): Promise<Account | null>;
}
