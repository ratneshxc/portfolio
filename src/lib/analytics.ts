import { posthogConfig } from './posthog-config';
import { publicUrl } from '../content/cv';

import type { AnalyticsEvent } from './posthog-config';
let referralRecorded = false;

export function track(event: AnalyticsEvent) {
  if (config) {
    if (!client || (event === 'cv-referral' && referralRecorded)) return;
    if (event === 'cv-referral') referralRecorded = true;
    client.capture(event, { $geoip_disable: false }, { send_instantly: true });
    return;
  }
  const endpoint = publicUrl(import.meta.env.VITE_ANALYTICS_ENDPOINT);
  if (!endpoint || typeof window === 'undefined') return;
  if (event === 'cv-referral') {
    if (referralRecorded) return;
    referralRecorded = true;
  }
  void fetch(endpoint, {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ event }),
  }).catch(() => undefined);
}

let enabled = false;
let client: ReturnType<typeof import('./posthog-client').startPostHog> | undefined;
const localHost =
  typeof location !== 'undefined' &&
  /^(?:localhost\.?|.+\.localhost\.?|127(?:\.\d{1,3}){3}|0\.0\.0\.0|\[::1\])$/i.test(
    location.hostname,
  );
const config =
  import.meta.env.DEV || localHost
    ? undefined
    : posthogConfig(import.meta.env.RN_POSTHOG_PROJECT_TOKEN, import.meta.env.RN_POSTHOG_HOST);

export const hasPostHog = Boolean(config);

export async function enableAnalytics(replay = false) {
  if (!config || enabled) return;
  enabled = true;
  try {
    const { startPostHog } = await import('./posthog-client');
    client = startPostHog(config, replay);
    client.capture('$pageview', { $geoip_disable: false }, { send_instantly: true });
    if (new URLSearchParams(window.location.search).get('ref') === 'cv') track('cv-referral');
  } catch {
    enabled = false;
    client = undefined;
    throw new Error('Analytics could not start');
  }
}

export function setReplayEnabled(replay: boolean) {
  if (replay) client?.startSessionRecording();
  else client?.stopSessionRecording();
}
