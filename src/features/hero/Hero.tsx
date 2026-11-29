import { profile } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';
import type { Locale } from '../../i18n/locales';
import { PrimaryActions } from '../shell/PrimaryActions';

export function Hero({ t, locale }: { t: Translate; locale: Locale }) {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability">
          <bdi>
            {profile.city}, {profile.country}
          </bdi>
        </p>
        <h1 id="hero-title">{t('role')}</h1>
        <PrimaryActions locale={locale} t={t} />
      </div>
      <div className="profile">
        <div className="portrait" aria-hidden="true">
          {profile.initials}
        </div>
        <p className="profile-name">
          <bdi>{profile.name}</bdi>
        </p>
      </div>
    </section>
  );
}
