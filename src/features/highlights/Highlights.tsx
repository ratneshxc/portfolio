import { profile } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';

export function Highlights({ t }: { t: Translate }) {
  return (
    <section className="container highlights" aria-label={t('impact')}>
      <div>
        <strong>
          {t('onboardMetric', { from: profile.onboarding, to: profile.onboardingTarget })}
        </strong>
        <p>{t('onboard')}</p>
      </div>
      <div>
        <strong>
          {t('deliveryMetric', { from: profile.deliveryWeeks, to: profile.deliveryDays })}
        </strong>
        <p>{t('delivery')}</p>
      </div>
    </section>
  );
}
