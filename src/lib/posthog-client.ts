import posthog from 'posthog-js';
import { analyticsEvents } from './posthog-config';
import type { posthogConfig } from './posthog-config';

type Config = NonNullable<ReturnType<typeof posthogConfig>>;
const allowedEvents = new Set<string>(['$pageview', '$snapshot', ...analyticsEvents]);

export function startPostHog(config: Config) {
  posthog.init(config.token, {
    api_host: config.api,
    defaults: '2026-08-30',
    persistence: 'memory',
    disable_cookie: true,
    person_profiles: 'never',
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    capture_performance: false,
    capture_exceptions: false,
    save_referrer: false,
    save_campaign_params: false,
    disable_surveys: true,
    enable_recording_console_log: false,
    disable_session_recording: true,
    session_recording: {
      maskAllInputs: true,
      maskTextSelector: '*',
      blockSelector: '#contact',
      captureJsonLd: false,
      maskCapturedNetworkRequestFn: () => null,
      recordHeaders: false,
      recordBody: false,
    },
    property_denylist: [
      '$referrer',
      '$referring_domain',
      '$initial_referrer',
      '$initial_referring_domain',
    ],
    before_send: (event) => {
      if (!event || !allowedEvents.has(event.event)) return null;
      for (const key of ['$current_url', '$initial_current_url']) {
        const value = event.properties?.[key];
        if (typeof value === 'string' && event.properties) {
          event.properties[key] = value.split(/[?#]/, 1)[0];
        }
      }
      return event;
    },
  });
  posthog.opt_in_capturing({ captureEventName: false });
  posthog.startSessionRecording();
  return posthog;
}
