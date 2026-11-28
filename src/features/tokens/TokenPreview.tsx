import { makeTranslator } from '../../i18n/config';
import { isLocale, localeCodes, locales } from '../../i18n/locales';
import { useTheme } from '../../theme/preferences';
import { tokens } from '../../tokens/tokens.generated';

export function TokenPreview() {
  const code = new URLSearchParams(location.search).get('lang');
  const locale = isLocale(code) ? code : 'en';
  const t = makeTranslator(locale);
  const { theme, cycle } = useTheme();
  return (
    <main className="container recovery" lang={locale} dir={locales[locale].dir}>
      <h1>{t('designTokens')}</h1>
      <button className="button outline" onClick={cycle}>
        {t(theme)}
      </button>
      <nav aria-label={t('language')}>
        {localeCodes.map((item) => (
          <a key={item} href={'?lang=' + item} lang={item}>
            {locales[item].name}
          </a>
        ))}
      </nav>
      <ul className="token-grid">
        {Object.entries(tokens.light).map(([name, value]) => (
          <li key={name}>
            <code>{name}</code>
            {value.startsWith('#') && (
              <span aria-hidden="true" style={{ background: 'var(--ds-' + name + ')' }} />
            )}
            <span>
              {tokens[theme === 'dark' ? 'dark' : 'light'][name as keyof typeof tokens.light]}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
