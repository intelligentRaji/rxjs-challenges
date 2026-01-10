import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const config = {
  singleQuote: true,
  printWidth: 100,
  tabWidth: 2,
  trailingComma: "all",
  singleAttributePerLine: true,
  overrides: [
    {
      files: "*.html",
      options: {
        parser: "angular"
      }
    }
  ],
  plugins: [path.join(__dirname, "tools/prettier/plugin.mjs")]
}

export default config;
