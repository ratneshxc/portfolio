import { useEffect, useState } from 'react';

export type Theme = 'system' | 'light' | 'dark';
const themes: readonly Theme[] = ['system', 'light', 'dark'];

export function nextTheme(theme: Theme): Theme {
  return themes[(themes.indexOf(theme) + 1) % themes.length] ?? 'system';
}

export function savePreference(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* In-memory preference still applies. */
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme | null>(null);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('theme');
      setTheme(saved === 'light' || saved === 'dark' ? saved : 'system');
    } catch {
      setTheme('system');
    }
  }, []);
  useEffect(() => {
    if (!theme) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      document.documentElement.dataset.theme =
        theme === 'system' ? (media.matches ? 'dark' : 'light') : theme;
    };
    apply();
    if (theme === 'system') media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);
  return {
    theme: theme ?? 'system',
    cycle: () => {
      const next = nextTheme(theme ?? 'system');
      savePreference('theme', next);
      setTheme(next);
    },
  };
}
