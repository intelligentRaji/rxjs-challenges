import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config = {
  singleQuote: true,
  printWidth: 90,
  tabWidth: 2,
  trailingComma: 'all',
  overrides: [
    {
      files: '*.html',
      options: {
        parser: 'angular',
      },
      printWidth: 80,
    },
  ],
  plugins: [path.join(__dirname, 'tools/prettier/plugin.mjs')],
};

export default config;
