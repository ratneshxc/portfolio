import { lazy, Suspense } from 'react';
import type { RouteRecord } from 'vite-react-ssg';
import { LanguageLinks, PortfolioPage, UnknownRoute } from './PortfolioPage';

export const routes: RouteRecord[] = [
  { path: '/', element: <LanguageLinks /> },
  { path: '/:locale/', element: <PortfolioPage /> },
  { path: '*', element: <UnknownRoute /> },
];

if (import.meta.env.DEV) {
  const TokenPreview = lazy(async () => ({
    default: (await import('../features/tokens/TokenPreview')).TokenPreview,
  }));
  routes.unshift({
    path: '/__tokens',
    element: (
      <Suspense>
        <TokenPreview />
      </Suspense>
    ),
  });
}
