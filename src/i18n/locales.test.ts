import { expect, it } from 'vitest';
import { makeTranslator } from './config';
import { monthLabel } from './format';
import { isLocale, locales } from './locales';

it('uses the supported locale and retains English fallback', () => {
  expect(isLocale('ar')).toBe(true);
  expect(isLocale('constructor')).toBe(false);
  expect(locales.ar.dir).toBe('rtl');
  expect(makeTranslator('fr')('contactMe')).toBe('Me contacter');
  expect(makeTranslator('ar')('switched', { name: 'Français' })).toContain('Français');
  expect(monthLabel('2026-02-01', 'en')).toBe('Feb 2026');
});
