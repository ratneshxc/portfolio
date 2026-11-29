import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('renders the editorial hierarchy and navigates by keyboard', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('h1')).toContainText('configuration-driven platforms.');
  await expect(page.locator('.work-card')).toHaveCount(6);
  await expect(page.locator('.profile .stats')).toContainText('Product lines');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByText('Experience').click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '#contact');
});

test('changes locale without reload and persists dark theme', async ({ page }) => {
  await page.goto('/en/?ref=cv#experience');
  await page.evaluate(() => {
    document.documentElement.dataset.testSession = 'same';
  });
  await page.getByRole('button', { name: 'العربية' }).click();
  await expect(page).toHaveURL(/\/ar\/\?ref=cv#experience$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('data-test-session', 'same');
  await expect(page.getByRole('button', { name: 'العربية' })).toBeFocused();
  await page.getByRole('button', { name: /Français/ }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  const theme = page.getByRole('button', { name: /^Thème/ });
  await theme.click();
  await theme.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('opens the mobile menu and avoids horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/en/');
  const menu = page.getByRole('button', { name: 'Open menu' });
  await menu.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
  }
});

for (const locale of ['en', 'fr', 'ar'])
  for (const theme of ['light', 'dark'] as const) {
    test('accessibility ' + locale + ' ' + theme, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto('/' + locale + '/');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(
        results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical'),
      ).toEqual([]);
    });
  }

test('static locale, preview metadata and analytics default', async ({ page, request }) => {
  const html = await (await request.get('/ar/')).text();
  expect(html).toContain('lang="ar" dir="rtl"');
  expect(html).toContain('hreflang="x-default"');
  expect(html).toContain('Content-Security-Policy');
  const posts: string[] = [];
  page.on('request', (request) => {
    if (request.method() === 'POST') posts.push(request.url());
  });
  await page.goto('/en/?ref=cv');
  await page.getByRole('button', { name: /Français/ }).click();
  expect(posts).toEqual([]);
});

test('returns a localized page for an invalid path', async ({ page }) => {
  const response = await page.goto('/ar/not-a-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'الصفحة غير موجودة' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/$/);
});

test('matches the desktop profile and work grid proportions', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/en/');
  await page.evaluate(() => document.fonts.ready);
  const profile = await page.locator('.profile').boundingBox();
  expect(profile?.x).toBeCloseTo(804, 0);
  expect(profile?.width).toBeCloseTo(396, 0);
  expect(profile?.y).toBeCloseTo(153, 0);
  const [first, second, third] = await page
    .locator('.work-card')
    .evaluateAll((cards) => cards.slice(0, 3).map((card) => card.getBoundingClientRect().top));
  expect(first).toBe(second);
  expect(second).toBe(third);
});

test('detects the browser language and retains referral and section on entry', async ({
  browser,
}) => {
  const context = await browser.newContext({ locale: 'fr-FR' });
  try {
    const page = await context.newPage();
    await page.goto(
      new URL(
        '/?ref=cv#experience',
        process.env.PORTFOLIO_TEST_URL ||
          'http://127.0.0.1:' + (process.env.PORTFOLIO_TEST_PORT || '4173'),
      ).href,
    );
    await expect(page).toHaveURL(/\/fr\/\?ref=cv#experience$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  } finally {
    await context.close();
  }
});

test('keeps the initial mobile actions visible and mirrors the Arabic composition', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('/en/');
  const actions = await page.locator('.actions').boundingBox();
  expect(actions && actions.y + actions.height).toBeLessThan(640);
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto('/ar/');
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
    }
  }
});
