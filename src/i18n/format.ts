import { locales } from './locales';
import type { Locale } from './locales';

export function monthLabel(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locales[locale].format, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date));
}
