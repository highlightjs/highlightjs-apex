// Builds dist/apex.cjs, for CommonJS `require()`, from
// src/languages/apex.js.
//
// The two minified files are not built here. They come from the Highlight.js
// CDN build, so that they are the same files that Highlight.js would make for
// this grammar:
//
//   dist/apex.min.js     Registers the grammar with the global `hljs`.
//   dist/apex.es.min.js  Exports the grammar function as the default.
//
// To make them, run `npm run build:cdn` (scripts/build-cdn.js). The
// `extra-build` job in .github/workflows/ci.yml checks that the committed files
// match that build.

import { build } from 'esbuild';
import { mkdir, readFile } from 'node:fs/promises';

const LANGUAGE = 'apex';
const entryPoint = `src/languages/${LANGUAGE}.js`;

const hljsPackage = JSON.parse(
  await readFile(
    new URL('../node_modules/highlight.js/package.json', import.meta.url),
    'utf8'
  )
);
const banner = `/*! \`${LANGUAGE}\` grammar compiled for Highlight.js ${hljsPackage.version} */`;

await mkdir('dist', { recursive: true });

// CommonJS: `module.exports` is the grammar function. It is also its own
// `default` property, so that `require('highlightjs-apex').default`, which
// earlier versions needed, continues to work.
await build({
  entryPoints: [entryPoint],
  bundle: true,
  target: 'es2018',
  legalComments: 'none',
  logLevel: 'info',
  outfile: `dist/${LANGUAGE}.cjs`,
  format: 'cjs',
  minify: false,
  banner: { js: banner },
  footer: {
    js: 'module.exports = module.exports.default;\nmodule.exports.default = module.exports;'
  }
});
