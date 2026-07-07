export const appConfig = {
  name: 'Hallaqi',
  version: '0.1.0-foundation',
  defaultLanguage: 'ar',
  supportedLanguages: ['ar', 'en'],
  currency: 'DZD',
  apiTimeout: 30000,
  maxRetries: 3,
  pagination: {
    limit: 20,
  },
} as const;
