import { useEffect, useState } from 'react';
import type { Translate } from '../../i18n/config';
import { enableAnalytics, hasPostHog, setReplayEnabled } from '../../lib/analytics';

const consentKey = 'portfolio.analytics.consent';

export function AnalyticsConsent({ t }: { t: Translate }) {
  const [state, setState] = useState<'loading' | 'off' | 'on' | 'error'>('loading');

  useEffect(() => {
    if (!hasPostHog) return;
    let replay = false;
    try {
      replay = sessionStorage.getItem(consentKey) === 'allow';
    } catch {
      // Recording stays off if the visitor's choice cannot be read.
    }
    void enableAnalytics(replay).then(
      () => setState(replay ? 'on' : 'off'),
      () => setState('error'),
    );
  }, []);

  if (!hasPostHog) return null;

  function toggleReplay() {
    const replay = state !== 'on';
    setReplayEnabled(replay);
    try {
      sessionStorage.setItem(consentKey, replay ? 'allow' : 'events');
    } catch {
      // The active page still honors the choice.
    }
    setState(replay ? 'on' : 'off');
  }

  return (
    <div className="container">
      <details className="analytics-settings">
        <summary>{t('analyticsPrivacy')}</summary>
        <p>{t('analyticsNotice')}</p>
        <div className="analytics-actions">
          <button
            className="button outline"
            type="button"
            disabled={state === 'loading' || state === 'error'}
            onClick={toggleReplay}
          >
            {t(state === 'on' ? 'analyticsOff' : 'analyticsOn')}
          </button>
        </div>
        {state === 'error' && <p role="alert">{t('analyticsError')}</p>}
      </details>
    </div>
  );
}
