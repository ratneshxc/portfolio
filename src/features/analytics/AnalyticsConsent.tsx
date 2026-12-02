import { useEffect, useState } from 'react';
import type { Translate } from '../../i18n/config';
import { disableAnalytics, enableAnalytics, hasPostHog } from '../../lib/analytics';

const consentKey = 'portfolio.analytics.consent';
type Consent = 'allow' | 'decline';
type State = 'idle' | 'prompt' | 'off' | 'loading' | 'on' | 'error';

function readConsent() {
  try {
    return sessionStorage.getItem(consentKey);
  } catch {
    return null;
  }
}

function saveConsent(consent: Consent) {
  try {
    sessionStorage.setItem(consentKey, consent);
  } catch {
    // The active page can still honor the choice when session storage is unavailable.
  }
}

export function AnalyticsConsent({ t }: { t: Translate }) {
  const [state, setState] = useState<State>('idle');

  useEffect(() => {
    if (!hasPostHog) return;
    const consent = readConsent();
    if (consent === 'allow') {
      setState('loading');
      void enableAnalytics().then(
        () => setState('on'),
        () => setState('error'),
      );
    } else {
      setState(consent === 'decline' ? 'off' : 'prompt');
    }
  }, []);

  if (!hasPostHog) return null;
  if (state === 'idle') return null;

  async function allow() {
    setState('loading');
    try {
      await enableAnalytics();
      saveConsent('allow');
      setState('on');
    } catch {
      setState('error');
    }
  }

  function decline() {
    disableAnalytics();
    saveConsent('decline');
    setState('off');
  }

  const controls = (
    <>
      <p>{t('analyticsNotice')}</p>
      <div className="analytics-actions">
        <button
          className="button outline"
          type="button"
          disabled={state === 'loading'}
          onClick={state === 'on' ? decline : allow}
        >
          {t(state === 'on' ? 'analyticsOff' : 'analyticsOn')}
        </button>
        {state === 'prompt' && (
          <button className="button outline" type="button" onClick={decline}>
            {t('analyticsDecline')}
          </button>
        )}
      </div>
      {state === 'error' && <p role="alert">{t('analyticsError')}</p>}
    </>
  );

  return (
    <div className="container">
      {state === 'prompt' ? (
        <section className="analytics-prompt" aria-label={t('analyticsPrivacy')}>
          <h2>{t('analyticsPrivacy')}</h2>
          {controls}
        </section>
      ) : (
        <details className="analytics-settings" open={state === 'error' || undefined}>
          <summary>{t('analyticsPrivacy')}</summary>
          {controls}
        </details>
      )}
    </div>
  );
}
