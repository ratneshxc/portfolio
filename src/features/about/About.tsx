import { profile } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';

export function About({ t }: { t: Translate }) {
  return (
    <section className="container editorial about" id="about" aria-labelledby="about-title">
      <h2 className="eyebrow" id="about-title">
        {t('about')}
      </h2>
      <div>
        <p className="about-lead">{t('aboutLead')}</p>
        <p>
          {t('aboutBody', {
            team: profile.team,
            peak: profile.peak,
            onboard: profile.onboarding,
            before: profile.deliveryWeeks,
            after: profile.deliveryDays,
          })}
        </p>
      </div>
    </section>
  );
}
