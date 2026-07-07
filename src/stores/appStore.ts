import { create } from 'zustand';
import { Language } from '../types';

interface AppState {
  language: Language;
  isRTL: boolean;
  notificationsEnabled: boolean;
  setLanguage: (lang: Language) => void;
  toggleNotifications: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  language: 'ar',
  isRTL: true,
  notificationsEnabled: true,

  setLanguage: (lang: Language) => {
    set({ language: lang, isRTL: lang === 'ar' });
  },

  toggleNotifications: () => {
    set((state) => ({ notificationsEnabled: !state.notificationsEnabled }));
  },
}));
