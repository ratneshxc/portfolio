import { Tags } from '../../components/Tags';
import { experience, profile, testSmart, work } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';
import { monthLabel } from '../../i18n/format';
import type { Locale } from '../../i18n/locales';

export function Dates({
  start,
  end,
  locale,
  t,
}: {
  start: string;
  end: string | null;
  locale: Locale;
  t: Translate;
}) {
  return (
    <>
      <time dateTime={start}>{monthLabel(start, locale)}</time> –{' '}
      {end ? <time dateTime={end}>{monthLabel(end, locale)}</time> : t('present')}
    </>
  );
}

export function Experience({ t, locale }: { t: Translate; locale: Locale }) {
  return (
    <section
      className="container editorial experience"
      id="experience"
      aria-labelledby="experience-title"
    >
      <h2 className="eyebrow" id="experience-title">
        {t('experience')}
      </h2>
      <ol className="timeline" role="list">
        {experience.map((role) => (
          <li key={role.id} className="timeline-entry" data-current={role.end === null}>
            <p className="date">
              <Dates start={role.start} end={role.end} locale={locale} t={t} />
              {role.city && (
                <>
                  {' '}
                  · <bdi>{role.city}</bdi>
                </>
              )}
            </p>
            <h3>{t(role.role)}</h3>
            <p className="employer">
              <bdi>{role.employer}</bdi>
            </p>
            <ul className="achievements">
              {role.achievements.map((key) => (
                <li key={key}>{t(key, { team: profile.team, peak: profile.peak })}</li>
              ))}
            </ul>
            {role.highlights && (
              <div className="role-projects">
                {role.highlights.map((id) => {
                  const project = work.find((entry) => entry.id === id);
                  if (!project?.short) return null;
                  return (
                    <div key={id}>
                      <p className="date">
                        <Dates start={project.start} end={project.end} locale={locale} t={t} />
                      </p>
                      <h4>
                        <bdi>{project.title}</bdi>
                      </h4>
                      <p>
                        {t(project.short)} <a href={'#' + id}>{t('seeProjects')}</a>
                      </p>
                    </div>
                  );
                })}
                <div>
                  <p className="date">
                    <Dates start={testSmart.start} end={testSmart.end} locale={locale} t={t} />
                  </p>
                  <h4>
                    <bdi>{testSmart.title}</bdi>
                  </h4>
                  <p>{t('testShort')}</p>
                </div>
              </div>
            )}
            <Tags entries={role.tags} t={t} />
          </li>
        ))}
      </ol>
    </section>
  );
}
