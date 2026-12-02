import { AnalyticsConsent } from '../analytics/AnalyticsConsent';
import { ArrowUpRight } from 'lucide-react';
import { repository } from '../../content/cv';
import { profile } from '../../content/portfolio';
import type { Translate } from '../../i18n/config';
import { ExternalLink } from './PrimaryActions';

export function Footer({ t }: { t: Translate }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {new Date().getUTCFullYear()} <bdi>{profile.name}</bdi>
        </p>
        <ExternalLink href={repository}>
          {t('source')} <ArrowUpRight aria-hidden="true" />
        </ExternalLink>
      </div>
      <AnalyticsConsent t={t} />
    </footer>
  );
}
