export const analyticsEvents = ['locale', 'download', 'github', 'linkedin', 'cv-referral'] as const;
export type AnalyticsEvent = (typeof analyticsEvents)[number];

export function posthogConfig(token?: string, host?: string) {
  if (!token?.startsWith('phc_')) return;
  const api = host?.replace(/\/$/, '');
  if (api !== 'https://us.i.posthog.com' && api !== 'https://eu.i.posthog.com') return;
  return { token, api, assets: api.replace('.i.', '-assets.i.') };
}
