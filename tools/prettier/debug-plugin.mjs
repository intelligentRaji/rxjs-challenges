import prettier from 'prettier';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pluginPath = path.join(__dirname, 'plugin.mjs');

async function test() {
  const code = `
.btn {
  @apply px-4 py-2;
}
`;

  try {
    const result = await prettier.format(code, {
      parser: 'css',
      plugins: [pluginPath],
    });
    console.log(result);
  } catch (err) {
    console.error('Formatting failed:', err);
  }
}

test();
