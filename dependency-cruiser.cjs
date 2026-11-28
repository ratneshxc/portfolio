module.exports = {
  forbidden: [
    { name: 'no-cycles', severity: 'error', from: {}, to: { circular: true } },
    { name: 'shared-layer', severity: 'error', from: { path: '^src/(components|lib|tokens)' }, to: { path: '^src/(app|features)' } },
    { name: 'features-to-app', severity: 'error', from: { path: '^src/features' }, to: { path: '^src/app' } },
  ],
  options: { doNotFollow: { path: 'node_modules' }, tsConfig: { fileName: 'tsconfig.json' } },
};
