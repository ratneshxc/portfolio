import type { Locale } from '../i18n/locales';
import { profile } from './portfolio';
import { englishCvPath } from './public-assets';

const env = import.meta.env;
export const base = env.BASE_URL;
export const siteOrigin = publicUrl(env.VITE_SITE_URL);
export const github = publicUrl(env.VITE_GITHUB_PROFILE) ?? profile.github;
export const repository = publicUrl(env.VITE_GITHUB_REPO);
export const showPhone = env.VITE_SHOW_PHONE !== 'false';

export function publicUrl(value: unknown) {
  if (typeof value !== 'string' || !value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const pdfs: Record<Locale, string | undefined> = {
  en: env.VITE_CV_EN || englishCvPath,
  fr: env.VITE_CV_FR,
  ar: env.VITE_CV_AR,
};

export function resolveCv(locale: Locale) {
  const approved = pdfs[locale] || pdfs.en;
  if (!approved || !/^cv\/[a-zA-Z0-9._-]+\.pdf$/.test(approved)) return undefined;
  return { href: base + approved, fallback: !pdfs[locale], filename: approved.split('/').at(-1) };
}
