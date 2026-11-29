import type { Translate } from '../../i18n/config';

const results = ['onboard', 'delivery', 'resultAgent'] as const;

export function Highlights({ t }: { t: Translate }) {
  return (
    <section className="container highlights" aria-labelledby="results-title">
      <h2 className="eyebrow" id="results-title">
        {t('impact')}
      </h2>
      {results.map((key) => (
        <div key={key}>
          <p>{t(key)}</p>
        </div>
      ))}
    </section>
  );
}
