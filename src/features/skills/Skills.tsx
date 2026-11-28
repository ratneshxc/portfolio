import { Tags } from '../../components/Tags';
import { skills } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';

export function Skills({ t }: { t: Translate }) {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <h2 className="eyebrow" id="skills-title">
        {t('technical')}
      </h2>
      {skills.map((group) => (
        <div key={group.title}>
          <h3>{t(group.title)}</h3>
          <Tags entries={group.entries} t={t} />
        </div>
      ))}
    </section>
  );
}
