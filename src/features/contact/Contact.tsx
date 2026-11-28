import { github, showPhone } from '../../content/cv';
import { profile } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';
import { ExternalLink } from '../shell/PrimaryActions';

export function Contact({ t }: { t: Translate }) {
  return (
    <section className="container" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <h2 id="contact-title">
            {t('contactStart')} <em>{t('contactAccent')}</em>
          </h2>
          <p>
            <bdi>
              {profile.city}, {profile.country}
            </bdi>{' '}
            · {t('availability')}
          </p>
        </div>
        <div className="contact-links">
          <a href={'mailto:' + profile.email}>
            <bdi>{profile.email}</bdi>
          </a>
          {showPhone && (
            <a href={'tel:' + profile.phone.replaceAll(' ', '')}>
              <bdi>{profile.phone}</bdi>
            </a>
          )}
          <ExternalLink href={profile.linkedin} event="linkedin">
            LinkedIn
          </ExternalLink>
          <ExternalLink href={github} event="github">
            GitHub
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
