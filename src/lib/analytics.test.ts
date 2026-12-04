// @vitest-environment-options {"url":"https://portfolio.example/"}
import { expect, it, vi } from 'vitest';

const sdk = vi.hoisted(() => ({
  init: vi.fn(),
  startSessionRecording: vi.fn(),
  stopSessionRecording: vi.fn(),
  capture: vi.fn(),
}));
vi.mock('posthog-js', () => ({ default: sdk }));

it('stops replay without stopping events', async () => {
  vi.stubEnv('DEV', false);
  vi.stubEnv('RN_POSTHOG_PROJECT_TOKEN', 'phc_test');
  vi.stubEnv('RN_POSTHOG_HOST', 'https://us.i.posthog.com');
  const { setReplayEnabled, enableAnalytics, track } = await import('./analytics');
  track('download');
  expect(sdk.init).not.toHaveBeenCalled();
  expect(sdk.capture).not.toHaveBeenCalled();

  await enableAnalytics(true);
  expect(sdk.init).toHaveBeenCalledWith(
    'phc_test',
    expect.objectContaining({
      persistence: 'memory',
      disable_cookie: true,
      autocapture: false,
      session_recording: expect.objectContaining({ maskAllInputs: true, maskTextSelector: '*' }),
    }),
  );
  expect(sdk.startSessionRecording).toHaveBeenCalledOnce();
  expect(sdk.capture).toHaveBeenCalledWith(
    '$pageview',
    { $geoip_disable: false },
    { send_instantly: true },
  );
  track('download');
  expect(sdk.capture).toHaveBeenLastCalledWith(
    'download',
    { $geoip_disable: false },
    expect.anything(),
  );

  setReplayEnabled(false);
  expect(sdk.stopSessionRecording).toHaveBeenCalledOnce();
  track('github');
  expect(sdk.capture).toHaveBeenCalledTimes(3);
});

it('keeps PostHog off in development with a configured project', async () => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.stubEnv('DEV', true);
  vi.stubEnv('RN_POSTHOG_PROJECT_TOKEN', 'phc_test');
  vi.stubEnv('RN_POSTHOG_HOST', 'https://us.i.posthog.com');
  const { enableAnalytics, hasPostHog, track } = await import('./analytics');

  await enableAnalytics();
  track('download');

  expect(hasPostHog).toBe(false);
  expect(sdk.init).not.toHaveBeenCalled();
  expect(sdk.capture).not.toHaveBeenCalled();
});

it('keeps PostHog off in a local production preview', async () => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.stubEnv('DEV', false);
  vi.stubEnv('RN_POSTHOG_PROJECT_TOKEN', 'phc_test');
  vi.stubEnv('RN_POSTHOG_HOST', 'https://us.i.posthog.com');
  vi.stubGlobal('location', new URL('http://127.0.0.1:4173/en/'));
  const { enableAnalytics, hasPostHog } = await import('./analytics');

  await enableAnalytics();

  expect(hasPostHog).toBe(false);
  expect(sdk.init).not.toHaveBeenCalled();
});

it('sends events without consent and starts replay only on request', async () => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.stubEnv('DEV', false);
  vi.stubEnv('RN_POSTHOG_PROJECT_TOKEN', 'phc_test');
  vi.stubEnv('RN_POSTHOG_HOST', 'https://us.i.posthog.com');
  const { enableAnalytics, setReplayEnabled, track } = await import('./analytics');

  await enableAnalytics();
  track('download');

  expect(sdk.capture.mock.calls.map(([event]) => event)).toEqual(['$pageview', 'download']);
  expect(sdk.init).toHaveBeenCalledWith(
    'phc_test',
    expect.objectContaining({ disable_session_recording: true }),
  );
  expect(sdk.startSessionRecording).not.toHaveBeenCalled();
  setReplayEnabled(true);
  expect(sdk.startSessionRecording).toHaveBeenCalledOnce();
});
