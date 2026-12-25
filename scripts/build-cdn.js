// Makes dist/apex.min.js and dist/apex.es.min.js with the
// Highlight.js CDN build, the same build that the `extra-build` job in
// .github/workflows/ci.yml runs.
//
// The CDN build is in the Highlight.js repository, not in the npm package. So
// this script clones Highlight.js into node_modules/.cache/highlight.js (the
// first time only), copies src/ into its extra/ folder, runs
// `node tools/build.js -t cdn`, and copies the 2 files back into dist/.

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const LANGUAGE = 'apex';
const HLJS_DIR = 'node_modules/.cache/highlight.js';
const EXTRA_DIR = `${HLJS_DIR}/extra/highlightjs-${LANGUAGE}`;
const FILES = [`${LANGUAGE}.min.js`, `${LANGUAGE}.es.min.js`];

/**
 * Runs a command and shows its output.
 *
 * @param {string} command
 * @param {string[]} args
 * @param {string} [cwd]
 */
function run(command, args, cwd) {
  console.log(`> ${command} ${args.join(' ')}`);
  execFileSync(command, args, { cwd, stdio: 'inherit' });
}

if (existsSync(HLJS_DIR)) {
  // Use the latest Highlight.js, as the CI job does.
  run('git', ['pull', '--ff-only', '--quiet'], HLJS_DIR);
} else {
  run('git', [
    'clone',
    '--depth',
    '1',
    '--quiet',
    'https://github.com/highlightjs/highlight.js.git',
    HLJS_DIR
  ]);
}
run(
  'npm',
  ['ci', '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel', 'error'],
  HLJS_DIR
);

rmSync(EXTRA_DIR, { recursive: true, force: true });
mkdirSync(EXTRA_DIR, { recursive: true });
cpSync('src', `${EXTRA_DIR}/src`, { recursive: true });

run('node', ['tools/build.js', '-t', 'cdn'], HLJS_DIR);

mkdirSync('dist', { recursive: true });
for (const file of FILES) {
  cpSync(`${EXTRA_DIR}/dist/${file}`, `dist/${file}`);
  console.log(`Wrote dist/${file}`);
}
