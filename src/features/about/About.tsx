import type { Translate } from '../../i18n/config';

export function About({ t }: { t: Translate }) {
  return (
    <section className="container editorial about" id="about" aria-labelledby="about-title">
      <h2 className="eyebrow" id="about-title">
        {t('professionalSummary')}
      </h2>
      <p>
        {t('summary')} {t('summaryDetails')}
      </p>
    </section>
  );
}
