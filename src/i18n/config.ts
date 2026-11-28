import { createInstance } from 'i18next';
import ICU from 'i18next-icu';
import { localeCodes, messages } from './locales';
import type { Locale, MessageKey } from './locales';

export type Translate = (key: MessageKey, values?: Record<string, string | number>) => string;

export function createLocaleInstance(locale: Locale) {
  const instance = createInstance();
  void instance.use(ICU).init({
    lng: locale,
    fallbackLng: 'en',
    initAsync: false,
    supportedLngs: localeCodes,
    resources: Object.fromEntries(
      localeCodes.map((code) => [code, { translation: messages[code] }]),
    ),
  });
  return instance;
}

export function makeTranslator(locale: Locale): Translate {
  const instance = createLocaleInstance(locale);
  return (key, values = {}) => instance.t(key, values);
}
