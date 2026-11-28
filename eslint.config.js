import js from '@eslint/js';
import ts from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';
export default ts.config(
  { ignores: ['dist/**', 'coverage/**', 'src/tokens/tokens.generated.ts'] },
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    files: ['src/**/*.tsx'],
    plugins: { 'react-hooks': hooks },
    rules: {
      ...hooks.configs.recommended.rules,
      'no-restricted-syntax': [
        'error',
        {
          selector: String.raw`JSXText[value=/[A-Za-z\u00C0-\u02AF\u0600-\u06FF]/]:not([value=/^\s*(GitHub|LinkedIn|\.)\s*$/])`,
          message: 'Use a typed translation key for user-facing text.',
        },
        {
          selector: 'JSXOpeningElement[name.name="img"]:not(:has(JSXAttribute[name.name="alt"]))',
          message: 'Images need localized alt text or an empty alt when decorative.',
        },
      ],
    },
  },
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: { process: 'readonly', URL: 'readonly', console: 'readonly' } },
  },
);
