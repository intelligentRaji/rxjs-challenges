import prettier from 'prettier';
import postcssPlugin from 'prettier/plugins/postcss.js';

const { group, indent, join, hardline } = prettier.doc.builders;

const cssParser = postcssPlugin.parsers.css;
const astFormat = cssParser.astFormat;

const originalPrinter = postcssPlugin.printers[astFormat];

const printers = {
  [astFormat]: {
    ...originalPrinter,
    print: (path, options, print) => {
      const node = path.getValue();

      if (node.type === 'css-atrule' && node.name === 'apply') {
        const params = node.params;
        // Split by whitespace
        const classes = params.split(/\s+/).filter(Boolean);

        if (classes.length > 1) {
          // Format:
          // @apply
          //   class1
          //   class2;
          return group(['@', node.name, indent([hardline, join(hardline, classes)]), ';']);
        }
      }

      return originalPrinter.print(path, options, print);
    },
  },
};

const parsers = {
  css: cssParser,
};

export { parsers, printers };
