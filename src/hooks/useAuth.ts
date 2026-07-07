import { useAuthStore } from '../stores/authStore';

export function useAuth() {
  const { account, isAuthenticated, isLoading, login, verifyOTP, logout } = useAuthStore();

  return {
    account,
    isAuthenticated,
    isLoading,
    login,
    verifyOTP,
    logout,
  };
}
