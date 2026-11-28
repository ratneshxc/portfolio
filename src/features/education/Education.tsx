import { education } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';

export function Education({ t }: { t: Translate }) {
  return (
    <section id="education" aria-labelledby="education-title">
      <h2 className="eyebrow" id="education-title">
        {t('education')}
      </h2>
      <p className="date">
        <bdi>
          {education.start} – {education.end}
        </bdi>
      </p>
      <h3>{education.title}</h3>
      <p>
        <bdi>{education.institution}</bdi>
      </p>
    </section>
  );
}
