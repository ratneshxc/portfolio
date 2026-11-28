import { base, siteOrigin } from '../../content/cv';
import type { Locale } from '../../i18n/locales';

export function localePath(locale: Locale) {
  return base + locale + '/';
}

export function publicPath(path: string) {
  const origin = siteOrigin ?? (typeof window === 'undefined' ? null : window.location.origin);
  return origin ? new URL(path, origin).href : path;
}
