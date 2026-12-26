// Builds the 3 readable files in dist/ from src/languages/apex.js:
//
//   dist/apex.cjs    CommonJS, for `require()`.
//   dist/apex.es.js  ES module. Exports the grammar function as the default.
//   dist/apex.js     Classic script. Registers the grammar with the global `hljs`.
//
// The two minified files are not built here. They come from the Highlight.js
// CDN build, so that they are the same files that Highlight.js would make for
// this grammar:
//
//   dist/apex.min.js     Registers the grammar with the global `hljs`.
//   dist/apex.es.min.js  Exports the grammar function as the default.
//
// To make them, run `npm run build:cdn` (scripts/build-cdn.js). To make all 5
// files, run `npm run build:all`. The `extra-build` job in
// .github/workflows/ci.yml checks that the committed minified files match the
// CDN build.

import { build } from 'esbuild';
import { mkdir, readFile } from 'node:fs/promises';

const LANGUAGE = 'apex';
const GLOBAL_NAME = 'hljsApex';

const hljsPackage = JSON.parse(
  await readFile(
    new URL('../node_modules/highlight.js/package.json', import.meta.url),
    'utf8'
  )
);
const banner = `/*! \`${LANGUAGE}\` grammar compiled for Highlight.js ${hljsPackage.version} */`;

const outputs = [
  {
    // `module.exports` is the grammar function. It is also its own `default`
    // property, so that `require('highlightjs-apex').default`, which earlier
    // versions needed, continues to work.
    outfile: `dist/${LANGUAGE}.cjs`,
    format: 'cjs',
    footer: {
      js: 'module.exports = module.exports.default;\nmodule.exports.default = module.exports;'
    }
  },
  {
    outfile: `dist/${LANGUAGE}.es.js`,
    format: 'esm'
  },
  {
    // The global variable is the grammar function, as in the grammar template.
    outfile: `dist/${LANGUAGE}.js`,
    format: 'iife',
    globalName: GLOBAL_NAME,
    footer: {
      js: `${GLOBAL_NAME} = ${GLOBAL_NAME}.default;\nhljs.registerLanguage('${LANGUAGE}', ${GLOBAL_NAME});`
    }
  }
];

await mkdir('dist', { recursive: true });

for (const output of outputs) {
  await build({
    entryPoints: [`src/languages/${LANGUAGE}.js`],
    bundle: true,
    target: 'es2018',
    legalComments: 'none',
    logLevel: 'info',
    minify: false,
    banner: { js: banner },
    ...output
  });
}
