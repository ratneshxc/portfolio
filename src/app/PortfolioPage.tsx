import { useEffect, useMemo, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { base } from '../content/cv';
import { profile } from '../content/portfolio';
import { About } from '../features/about/About';
import { Contact } from '../features/contact/Contact';
import { Education } from '../features/education/Education';
import { Experience } from '../features/experience/Experience';
import { Hero } from '../features/hero/Hero';
import { Highlights } from '../features/highlights/Highlights';
import { localePath, publicPath } from '../features/seo/metadata';
import { Footer } from '../features/shell/Footer';
import { Header } from '../features/shell/Header';
import { Skills } from '../features/skills/Skills';
import { SelectedWork } from '../features/work/SelectedWork';
import { createLocaleInstance, makeTranslator } from '../i18n/config';
import type { Translate } from '../i18n/config';
import { isLocale, localeCodes, locales } from '../i18n/locales';
import type { Locale } from '../i18n/locales';
import { track } from '../lib/analytics';
import { savePreference, useTheme } from '../theme/preferences';
import { ErrorBoundary } from './ErrorBoundary';

export function LanguageLinks({
  locale = 'en',
  missing = false,
}: {
  locale?: Locale;
  missing?: boolean;
}) {
  const t = makeTranslator(locale);
  return (
    <main className="container recovery">
      {missing && (
        <>
          <h1>{t('missingTitle')}</h1>
          <p>{t('missingBody')}</p>
        </>
      )}
      <nav aria-label={t('language')}>
        {localeCodes.map((code) => (
          <a href={localePath(code)} key={code} lang={code}>
            {locales[code].name}
          </a>
        ))}
      </nav>
    </main>
  );
}

export function UnknownRoute() {
  const location = useLocation();
  const firstSegment = location.pathname.split('/')[1];
  if (isLocale(firstSegment)) return <LanguageLinks locale={firstSegment} missing />;
  return <Navigate to={'/en/' + location.search + location.hash} replace />;
}

function Portfolio({ locale }: { locale: Locale }) {
  const instance = useMemo(() => createLocaleInstance(locale), [locale]);
  const t: Translate = useMemo(
    () =>
      (key, values = {}) =>
        instance.t(key, values),
    [instance],
  );
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, cycle } = useTheme();
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locales[locale].dir;
    const meta = {
      title: profile.name + ' · ' + t('role'),
      description: t('summary', { name: profile.name, years: profile.years }),
    };
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', meta.description);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute('content', publicPath(localePath(locale)));
    document
      .querySelector('meta[property="og:image"]')
      ?.setAttribute('content', publicPath(base + 'og/' + locale + '.png'));
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', publicPath(localePath(locale)));
    if (new URLSearchParams(location.search).get('ref') === 'cv') track('cv-referral');
  }, [locale, location.search, t]);

  function changeLocale(next: Locale) {
    if (next === locale) return;
    const top = window.scrollY;
    const focused = document.activeElement;
    const anchor = document.getElementById(location.hash.slice(1));
    const anchorOffset = anchor?.getBoundingClientRect().top;
    savePreference('locale', next);
    navigate('/' + next + '/' + location.search + location.hash, {
      preventScrollReset: true,
      flushSync: true,
    });
    setAnnouncement(makeTranslator(next)('switched', { name: locales[next].name }));
    track('locale');
    requestAnimationFrame(() => {
      if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
      window.scrollTo({
        top:
          anchor?.isConnected && anchorOffset !== undefined
            ? window.scrollY + anchor.getBoundingClientRect().top - anchorOffset
            : top,
        behavior: 'instant',
      });
    });
  }

  const fallback = (
    <p role="alert">
      {t('error')} <a href={localePath(locale)}>{t('home')}</a>
    </p>
  );
  return (
    <I18nextProvider i18n={instance}>
      <ErrorBoundary fallback={<main className="container recovery">{fallback}</main>}>
        <Header t={t} locale={locale} changeLocale={changeLocale} theme={theme} cycle={cycle} />
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
        <main id="main" tabIndex={-1}>
          <Hero t={t} locale={locale} />
          <Highlights t={t} />
          <About t={t} />
          <ErrorBoundary fallback={fallback}>
            <Experience t={t} locale={locale} />
          </ErrorBoundary>
          <ErrorBoundary fallback={fallback}>
            <SelectedWork t={t} locale={locale} />
          </ErrorBoundary>
          <div className="container credentials">
            <Skills t={t} />
            <Education t={t} />
          </div>
          <Contact t={t} />
        </main>
        <Footer t={t} />
      </ErrorBoundary>
    </I18nextProvider>
  );
}

export function PortfolioPage() {
  const { locale } = useParams();
  return isLocale(locale) ? <Portfolio locale={locale} /> : <UnknownRoute />;
}
