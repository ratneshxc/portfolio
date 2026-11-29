import { Tags } from '../../components/Tags';
import { work } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';
import type { Locale } from '../../i18n/locales';
import { Dates } from '../experience/Experience';

export function SelectedWork({ t, locale }: { t: Translate; locale: Locale }) {
  return (
    <section className="showcase" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-head">
          <h2 id="work-title">{t('selected')}</h2>
          <p>{t('confidential')}</p>
        </div>
        <div className="work-grid">
          {work.map((project) => (
            <article className="work-card" id={project.id} key={project.id}>
              <p className="card-band" data-category={project.id}>
                {t(project.category)}
              </p>
              <div className="card-copy">
                <p className="date">
                  <Dates start={project.start} end={project.end} locale={locale} t={t} since />
                </p>
                <h3>{project.titleKey ? t(project.titleKey) : <bdi>{project.title}</bdi>}</h3>
                <p className="card-description">
                  {project.achievements.map((key) => t(key)).join(' ')}
                </p>
                <Tags entries={project.tags} t={t} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
