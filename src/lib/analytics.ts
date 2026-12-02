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
let generation = 0;
let client: ReturnType<typeof import('./posthog-client').startPostHog> | undefined;
const config = posthogConfig(
  import.meta.env.RN_POSTHOG_PROJECT_TOKEN,
  import.meta.env.RN_POSTHOG_HOST,
);

export const hasPostHog = Boolean(config);

export async function enableAnalytics() {
  if (!config || enabled) return;
  enabled = true;
  const current = ++generation;
  try {
    const { startPostHog } = await import('./posthog-client');
    if (current !== generation) return;
    client = startPostHog(config);
    client.capture('$pageview', { $geoip_disable: false }, { send_instantly: true });
    if (new URLSearchParams(window.location.search).get('ref') === 'cv') track('cv-referral');
  } catch {
    if (current === generation) {
      enabled = false;
      client = undefined;
    }
    throw new Error('Analytics could not start');
  }
}

export function disableAnalytics() {
  enabled = false;
  generation++;
  client?.stopSessionRecording();
  client?.opt_out_capturing();
  client = undefined;
  referralRecorded = false;
}
