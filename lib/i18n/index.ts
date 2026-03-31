import en from './en';
import es from './es';
import gn from './gn';

export const LOCALES = ['en', 'es', 'gn'] as const;
export type Locale = typeof LOCALES[number];
export type Translations = typeof en;

export const DEFAULT_LOCALE: Locale = 'en';
export const COOKIE_NAME = 'luxe_locale';

const translations: Record<Locale, Translations> = {
  en,
  es,
  gn,
};

export function getTranslations(locale: Locale): Translations {
  return translations[locale] || translations[DEFAULT_LOCALE];
}
