import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => vi.resetModules());

it('offers the approved locale PDF and labels the English fallback', async () => {
  vi.resetModules();
  vi.stubEnv('VITE_CV_EN', 'cv/Ratneshwar-Pal-CV-en.pdf');
  vi.stubEnv('VITE_CV_AR', 'cv/Ratneshwar-Pal-CV-ar.pdf');
  const { resolveCv } = await import('./cv');
  expect(resolveCv('ar')).toMatchObject({ filename: 'Ratneshwar-Pal-CV-ar.pdf', fallback: false });
  expect(resolveCv('fr')).toMatchObject({ filename: 'Ratneshwar-Pal-CV-en.pdf', fallback: true });
});

it('rejects traversing CV paths and unsafe public URLs', async () => {
  vi.resetModules();
  vi.stubEnv('VITE_CV_EN', 'cv/../../private.pdf');
  const { resolveCv, publicUrl } = await import('./cv');
  expect(resolveCv('en')).toBeUndefined();
  expect(publicUrl('not a URL')).toBeUndefined();
  expect(publicUrl('javascript:alert(1)')).toBeUndefined();
  expect(publicUrl('https://example.org')).toBe('https://example.org/');
});
