import { useAppStore } from '../stores/appStore';
import { useTranslation } from 'react-i18next';
import { Language } from '../types';

export function useLanguage() {
  const { language, isRTL, setLanguage } = useAppStore();
  const { i18n } = useTranslation();

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    changeLanguage(newLang);
  };

  return {
    language,
    isRTL,
    changeLanguage,
    toggleLanguage,
  };
}
