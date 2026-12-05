export type Locale = 'ru' | 'ky' | 'en';

export const SUPPORTED_LOCALES: readonly Locale[] = ['ru', 'ky', 'en'] as const;

export const LOCALE_STORAGE_KEY = 'teplodom_locale_v1';

export function isSupportedLocale(value: unknown): value is Locale {
  return value === 'ru' || value === 'ky' || value === 'en';
}
