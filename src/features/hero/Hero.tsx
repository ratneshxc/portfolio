import { profile } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';
import type { Locale } from '../../i18n/locales';
import { PrimaryActions } from '../shell/PrimaryActions';

export function Hero({ t, locale }: { t: Translate; locale: Locale }) {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability">
          <bdi>{profile.city}</bdi> · {t('availability')}
        </p>
        <h1 id="hero-title">
          {t('heroStart')} <em>{t('heroAccent')}</em>
          {locale === 'en' ? ' ' : ''}
          {t('heroEnd')}
        </h1>
        <p className="hero-summary">{t('summary', { name: profile.name, years: profile.years })}</p>
        <PrimaryActions locale={locale} t={t} />
      </div>
      <div className="profile">
        <div className="portrait" aria-hidden="true">
          {profile.initials}
        </div>
        <p className="profile-name">
          <bdi>{profile.name}</bdi>
        </p>
        <p className="profile-role">{t('role')}</p>
        <dl className="stats">
          <div>
            <dt>{t('years')}</dt>
            <dd>{profile.years}+</dd>
          </div>
          <div>
            <dt>{t('engineers')}</dt>
            <dd>{profile.team}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
