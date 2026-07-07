export const APP_NAME = 'Hallaqi';
export const APP_VERSION = '0.1.0-foundation';

export const DEFAULT_LANGUAGE = 'ar';
export const SUPPORTED_LANGUAGES = ['ar', 'en'] as const;

export const CURRENCY = 'DZD';
export const CURRENCY_SYMBOL = 'دج';

export const CITIES = [
  'الجزائر العاصمة',
  'وهران',
  'قسنطينة',
  'عنابة',
  'سطيف',
  'بلعباس',
];

export const OTP_LENGTH = 6;
export const OTP_TIMEOUT_SECONDS = 60;

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@hallaqi/auth_token',
  ACCOUNT: '@hallaqi/account',
  LANGUAGE: '@hallaqi/language',
  ONBOARDING_COMPLETE: '@hallaqi/onboarding_complete',
} as const;
