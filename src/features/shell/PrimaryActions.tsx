import { ArrowUpRight, Download } from 'lucide-react';
import { github, resolveCv } from '../../content/cv';
import type { Translate } from '../../i18n/config';
import type { Locale } from '../../i18n/locales';
import { track } from '../../lib/analytics';

export function ExternalLink({
  href,
  children,
  className,
  event,
}: {
  href?: string | undefined;
  children: React.ReactNode;
  className?: string;
  event?: 'github' | 'linkedin';
}) {
  if (!href)
    return (
      <span aria-disabled="true" className={className}>
        {children}
      </span>
    );
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        if (event) track(event);
      }}
    >
      {children}
    </a>
  );
}

export function PrimaryActions({ t, locale }: { t: Translate; locale: Locale }) {
  const cv = resolveCv(locale);
  return (
    <div className="actions">
      {cv ? (
        <a
          className="button primary"
          href={cv.href}
          download={cv.filename}
          onClick={() => track('download')}
        >
          <Download aria-hidden="true" />
          {t(cv.fallback && locale !== 'en' ? 'downloadEnglish' : 'download')}
        </a>
      ) : (
        <span className="button primary" aria-disabled="true" title={t('unavailable')}>
          <Download aria-hidden="true" />
          {t('download')}
        </span>
      )}
      <a className="button outline" href="#contact">
        {t('contactMe')}
      </a>
      <ExternalLink className="button subtle" href={github} event="github">
        GitHub <ArrowUpRight aria-hidden="true" />
      </ExternalLink>
    </div>
  );
}
