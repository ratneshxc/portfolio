import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../app/routes';
import { ExternalLink } from '../features/shell/PrimaryActions';
import type { Locale } from '../i18n/locales';

function renderPortfolio(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const view = render(<RouterProvider router={router} />);
  return { ...view, router };
}

describe('portfolio component contracts', () => {
  for (const locale of ['en', 'ar'] satisfies Locale[]) {
    it('renders accessible ' + locale + ' sections', async () => {
      const { container } = renderPortfolio('/' + locale + '/');
      expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
      expect(screen.getAllByRole('article')).toHaveLength(6);
      expect(
        (await axe(container, { rules: { 'color-contrast': { enabled: false } } })).violations,
      ).toEqual([]);
    });
  }

  it('preserves anchors and source query on locale change', async () => {
    const { router } = renderPortfolio('/en/?ref=cv#experience');
    await userEvent.click(screen.getByRole('button', { name: /Français/ }));
    expect(router.state.location).toMatchObject({
      pathname: '/fr/',
      search: '?ref=cv',
      hash: '#experience',
    });
    expect(document.documentElement.lang).toBe('fr');
    expect(localStorage.getItem('locale')).toBe('fr');
  });

  it('reads a stored theme and cycles through the device preference', async () => {
    localStorage.setItem('theme', 'dark');
    renderPortfolio('/en/');
    const control = screen.getByRole('button', { name: /Switch to System/ });
    expect(document.documentElement.dataset.theme).toBe('dark');
    await userEvent.click(control);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('system');
  });

  it('renders localized recovery and normalizes unsupported locales', async () => {
    const { router } = renderPortfolio('/ar/missing');
    expect(screen.getByRole('heading', { name: 'الصفحة غير موجودة' })).toBeTruthy();
    await act(() => router.navigate('/zz/?ref=cv#experience'));
    expect(router.state.location).toMatchObject({
      pathname: '/en/',
      search: '?ref=cv',
      hash: '#experience',
    });
  });

  it('applies external link protections only to usable links', () => {
    const { rerender } = render(
      <ExternalLink href="https://github.com/example">GitHub</ExternalLink>,
    );
    expect(screen.getByRole('link').getAttribute('rel')).toBe('noopener noreferrer');
    rerender(<ExternalLink>GitHub</ExternalLink>);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText('GitHub').getAttribute('aria-disabled')).toBe('true');
  });
});

it('records a single referral and leaves primary actions independent of telemetry', async () => {
  vi.resetModules();
  vi.stubEnv('VITE_POSTHOG_PROJECT_TOKEN', '');
  vi.stubEnv('VITE_ANALYTICS_ENDPOINT', 'https://example.com/event');
  const fetch = vi.fn().mockRejectedValue(new Error('offline'));
  vi.stubGlobal('fetch', fetch);
  const { track } = await import('../lib/analytics');
  track('cv-referral');
  track('cv-referral');
  track('download');
  expect(fetch).toHaveBeenCalledTimes(2);
  expect(fetch.mock.calls[0]?.[1]).toMatchObject({
    credentials: 'omit',
    body: '{"event":"cv-referral"}',
  });
});

it('keeps the selected theme usable with storage unavailable', async () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementationOnce(() => {
    throw new Error('blocked');
  });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
    throw new Error('blocked');
  });
  const { unmount } = renderPortfolio('/en/');
  try {
    await userEvent.click(screen.getByRole('button', { name: /Switch to Light/ }));
    expect(document.documentElement.dataset.theme).toBe('light');
  } finally {
    unmount();
    vi.restoreAllMocks();
  }
});
