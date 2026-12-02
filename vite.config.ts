import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import 'vite-react-ssg';

export default defineConfig(({ mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: env.BASE_URL || '/',
    envPrefix: ['VITE_', 'RN_POSTHOG_PROJECT_TOKEN', 'RN_POSTHOG_HOST'],
    build: { minify: 'terser' },
    appType: isPreview ? 'mpa' : 'spa',
    plugins: [
      react(),
      tailwind(),
      {
        name: 'portfolio-pages-preview',
        configurePreviewServer(server) {
          return () =>
            server.middlewares.use(async (request, response, next) => {
              if (
                !request.headers.accept?.includes('text/html') ||
                request.url?.endsWith('.html')
              ) {
                next();
                return;
              }
              try {
                const page = await readFile(
                  resolve(server.config.root, server.config.build.outDir, '404.html'),
                );
                response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
              } catch (error) {
                next(error);
              }
            });
        },
      },
    ],
    ssgOptions: {
      dirStyle: 'nested',
      includedRoutes: () => ['/', '/en/', '/fr/', '/ar/'],
    },
  };
});
