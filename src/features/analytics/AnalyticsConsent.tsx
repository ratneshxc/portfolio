import { useState } from 'react';
import type { Translate } from '../../i18n/config';
import { disableAnalytics, enableAnalytics, hasPostHog } from '../../lib/analytics';

export function AnalyticsConsent({ t }: { t: Translate }) {
  const [state, setState] = useState<'off' | 'loading' | 'on' | 'error'>('off');
  if (!hasPostHog) return null;
  return (
    <div className="container">
      <details>
        <summary>{t('analyticsPrivacy')}</summary>
        <p>{t('analyticsNotice')}</p>
        <button
          className="button outline"
          type="button"
          disabled={state === 'loading'}
          onClick={async () => {
            if (state === 'on') {
              disableAnalytics();
              setState('off');
              return;
            }
            setState('loading');
            try {
              await enableAnalytics();
              setState('on');
            } catch {
              setState('error');
            }
          }}
        >
          {t(state === 'on' ? 'analyticsOff' : 'analyticsOn')}
        </button>
        {state === 'error' && <p role="alert">{t('analyticsError')}</p>}
      </details>
    </div>
  );
}
