import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';
import { localeCodes, locales } from '../../i18n/locales';
import type { Locale } from '../../i18n/locales';
import { nextTheme } from '../../theme/preferences';
import type { Theme } from '../../theme/preferences';

const sections = ['about', 'experience', 'work', 'skills', 'contact'] as const;

function useActiveSection() {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const update = () => {
      const edge = (document.querySelector('header')?.offsetHeight ?? 0) + 56;
      setActive(
        sections
          .filter(
            (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= edge,
          )
          .at(-1),
      );
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return active;
}

export function Header({
  t,
  locale,
  changeLocale,
  theme,
  cycle,
}: {
  t: Translate;
  locale: Locale;
  changeLocale: (locale: Locale) => void;
  theme: Theme;
  cycle: () => void;
}) {
  const active = useActiveSection();
  const next = nextTheme(theme);
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <div className="container header-inner">
        <a href="#main" className="mark" aria-label={profile.initials + '. — ' + t('home')}>
          {profile.initials}
          <span>.</span>
        </a>
        <div className="header-controls">
          <nav className="desktop-nav" aria-label={t('mainNav')}>
            {sections.map((id) => (
              <a href={'#' + id} key={id} aria-current={active === id ? 'location' : undefined}>
                {t(id)}
              </a>
            ))}
          </nav>
          <div className="languages" role="group" aria-label={t('language')}>
            {localeCodes.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={
                  code === 'ar'
                    ? locales[code].name
                    : locales[code].label + ' — ' + locales[code].name
                }
                aria-pressed={locale === code}
                onClick={() => changeLocale(code)}
              >
                {locales[code].label}
              </button>
            ))}
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={cycle}
            aria-label={t('theme', { mode: t(theme), next: t(next) })}
          >
            {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </button>
          <Dialog.Root>
            <Dialog.Trigger className="icon-button mobile-trigger" aria-label={t('menu')}>
              <Menu aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay" />
              <Dialog.Content className="menu-panel" aria-describedby={undefined}>
                <Dialog.Title>{t('mainNav')}</Dialog.Title>
                <Dialog.Close className="icon-button menu-close" aria-label={t('close')}>
                  <X aria-hidden="true" />
                </Dialog.Close>
                <nav aria-label={t('mainNav')}>
                  {sections.map((id) => (
                    <Dialog.Close asChild key={id}>
                      <a href={'#' + id} aria-current={active === id ? 'location' : undefined}>
                        {t(id)}
                      </a>
                    </Dialog.Close>
                  ))}
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
