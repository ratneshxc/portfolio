module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm preview --port 4175 --strictPort',
      startServerReadyPattern: 'Local:',
      url: ['http://127.0.0.1:4175/en/', 'http://127.0.0.1:4175/fr/', 'http://127.0.0.1:4175/ar/'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 1 }],
      },
    },
  },
};
