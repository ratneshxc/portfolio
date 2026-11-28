import { publicUrl } from '../content/cv';

type Event = 'locale' | 'download' | 'github' | 'linkedin' | 'cv-referral';
let referralRecorded = false;

export function track(event: Event) {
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
