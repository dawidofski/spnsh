import js from '@eslint/js';
import ts from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';
const ro = (names) => Object.fromEntries(names.split(' ').map((n) => [n, 'readonly']));
export default ts.config(
  { ignores: ['dist', '.work', 'node_modules', 'public'] },
  js.configs.recommended,
  ...ts.configs.recommended,
  { files: ['src/**/*.{ts,tsx}'], plugins: { 'react-hooks': hooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'warn' } },
  { files: ['src/sw.js'], languageOptions: { globals: ro('__FILES__ self caches Request URL location fetch') } },
  { files: ['scripts/*.mjs'], languageOptions: { globals: ro('console process URL Response') } },
);
