// Builds the 5 files in dist/ from src/languages/apex.js:
//
//   dist/apex.cjs         CommonJS, for `require()`.
//   dist/apex.es.js       ES module. Exports the grammar function as the default.
//   dist/apex.es.min.js   The same ES module, minified.
//   dist/apex.js          Classic script. Registers the grammar with the global `hljs`.
//   dist/apex.min.js      Classic script, minified. Adds no global variable.
//
// The 2 minified files are the same files that the Highlight.js CDN build makes
// (`node tools/build.js -t cdn` on the branch 11-stable). The `extra-build` job
// in .github/workflows/ci.yml checks this. So keep the terser options and the
// wrapper code the same as in Highlight.js.
//
// All files run in strict mode. ES modules are always strict. The minified files
// have "use strict" inside the grammar, as in the Highlight.js build.
//
// The build needs only the npm dependencies, not the Highlight.js repository.

import { readFileSync } from 'node:fs';
import { minify } from 'terser';

const LANGUAGE = 'apex';
const GLOBAL_NAME = 'hljsApex';
// The name that the Highlight.js CDN build gives to a grammar
const CDN_NAME = 'hljsGrammar';

const { version } = JSON.parse(readFileSync(new URL('./node_modules/@highlightjs/cdn-assets/package.json', import.meta.url), 'utf8'));
// Never remove this line. Projects read the Highlight.js version in it.
const banner = `/*! \`${LANGUAGE}\` grammar compiled for Highlight.js ${version} */`;
// The directive works only as the first statement, so it follows the banner.
const strictBanner = `${banner}\n"use strict";`;

// From tools/build_config.js of Highlight.js
const TERSER_OPTIONS = {
	format: { max_line_len: 80, ascii_only: true },
	compress: {
		ecma: 2015,
		unsafe_arrows: true,
		passes: 2,
		unsafe: true,
		warnings: true,
		dead_code: true,
		toplevel: 'funcs'
	}
};

const register = (name) => `hljs.registerLanguage('${LANGUAGE}', ${name});`;

/**
 * Puts the code into the wrapper of the Highlight.js CDN build, then minifies it.
 *
 * @param {(code: string) => string} wrap
 */
const minifyAsCdn = (wrap) => ({
	name: 'minify-as-cdn',
	async renderChunk(code) {
		// terser changes the options object, so give it a copy.
		const result = await minify(wrap(code), structuredClone(TERSER_OPTIONS));
		return { code: result.code, map: null };
	},
	// Rollup adds a final newline. The Highlight.js build has none.
	generateBundle(_options, bundle) {
		for (const chunk of Object.values(bundle)) {
			chunk.code = chunk.code.trimEnd();
		}
	}
});

const browserScript = (code) => `${banner}
  (function(){
    ${code}
    ${register(CDN_NAME)}
  })();`;

const esModule = (code) => `${banner}
${code};
export default ${CDN_NAME};`;

export default {
	input: `src/languages/${LANGUAGE}.js`,
	output: [
		{
			file: `dist/${LANGUAGE}.cjs`,
			format: 'cjs',
			exports: 'default',
			strict: false,
			banner: strictBanner,
			// `require('highlightjs-apex').default`, which earlier versions needed,
			// continues to work.
			footer: 'module.exports.default = module.exports;'
		},
		{
			file: `dist/${LANGUAGE}.es.js`,
			format: 'es',
			banner
		},
		{
			file: `dist/${LANGUAGE}.js`,
			format: 'iife',
			name: GLOBAL_NAME,
			strict: false,
			banner: strictBanner,
			footer: register(GLOBAL_NAME)
		},
		{
			file: `dist/${LANGUAGE}.min.js`,
			format: 'iife',
			name: CDN_NAME,
			plugins: [minifyAsCdn(browserScript)]
		},
		{
			// `iife` is correct here. The wrapper adds the `export`.
			file: `dist/${LANGUAGE}.es.min.js`,
			format: 'iife',
			name: CDN_NAME,
			plugins: [minifyAsCdn(esModule)]
		}
	]
};
