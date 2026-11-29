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
        </div>
        <div className="work-grid">
          {work.map((project) => (
            <article className="work-card" id={project.id} key={project.id}>
              <div className="card-copy">
                <p className="date">
                  <Dates start={project.start} end={project.end} locale={locale} t={t} since />
                </p>
                <h3>
                  <bdi>{project.title}</bdi>
                </h3>
                {project.subtitle && <p>{t(project.subtitle)}</p>}
                <ul className="achievements">
                  {project.achievements.map((key) => (
                    <li key={key}>{t(key)}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
