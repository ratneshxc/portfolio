import en from '../../public/locales/en.json';
import fr from '../../public/locales/fr.json';
import ar from '../../public/locales/ar.json';

export const locales = {
  en: { name: 'English', label: 'EN', dir: 'ltr', format: 'en' },
  fr: { name: 'Français', label: 'FR', dir: 'ltr', format: 'fr' },
  ar: { name: 'العربية', label: 'العربية', dir: 'rtl', format: 'ar-u-nu-latn' },
} as const;
export type Locale = keyof typeof locales;
export const localeCodes = Object.keys(locales) as Locale[];

export const messages = { en, fr, ar };
export type MessageKey = Exclude<keyof typeof en, '_meta'>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && Object.hasOwn(locales, value);
}
