import { expect, it, vi } from 'vitest';

const sdk = vi.hoisted(() => ({
  init: vi.fn(),
  opt_in_capturing: vi.fn(),
  opt_out_capturing: vi.fn(),
  startSessionRecording: vi.fn(),
  stopSessionRecording: vi.fn(),
  capture: vi.fn(),
}));
vi.mock('posthog-js', () => ({ default: sdk }));

it('initializes replay and captures events only during the opt-in visit', async () => {
  vi.stubEnv('RN_POSTHOG_PROJECT_TOKEN', 'phc_test');
  vi.stubEnv('RN_POSTHOG_HOST', 'https://us.i.posthog.com');
  const { disableAnalytics, enableAnalytics, track } = await import('./analytics');
  track('download');
  expect(sdk.init).not.toHaveBeenCalled();
  expect(sdk.capture).not.toHaveBeenCalled();

  await enableAnalytics();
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

  disableAnalytics();
  expect(sdk.stopSessionRecording).toHaveBeenCalledOnce();
  expect(sdk.opt_out_capturing).toHaveBeenCalledOnce();
  track('github');
  expect(sdk.capture).toHaveBeenCalledTimes(2);
});
