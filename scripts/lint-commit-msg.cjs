#!/usr/bin/env node
/**
 * lint-commit-msg.cjs
 *
 * Validates the commit message against the project's semantic commit
 * convention. Called by the Husky commit-msg hook with the path to the
 * commit message file.
 *
 * Convention:  <type>(<scope>)<!>?: <description>
 * The scope is required. The files end in .cjs, because package.json sets
 * "type": "module".
 *
 * Valid types come from git-automation.config.json (commitTypes), defaulting
 * to: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert, deps
 *
 * A trailing `!` on the type/scope marks a breaking change and REQUIRES a
 * `BREAKING CHANGE: ` footer paragraph in the body (that text heads the
 * changelog). Release-please control markers (`BEGIN_…`/`END_…`) must be
 * balanced — an unmatched one silently mangles the changelog.
 *
 * Exits 1 (blocks the commit) if the format is wrong, a breaking change lacks
 * its footer or has more than one, or a control marker is unbalanced. It also blocks these faults:
 * a description that starts with an upper-case letter, ends with a full stop,
 * or holds an `@word`; a nested commit title longer than 72 characters; a
 * `Co-Authored-By` trailer that names a Claude model or version; and a
 * "Generated with Claude Code" line.
 * Prints a warning but exits 0 for minor issues (short/generic description,
 * control markers present in a commit message).
 */

const fs = require('fs');
const { loadConfig } = require('./lib/automation-config.cjs');

const { commitTypes } = loadConfig();

const msgFile = process.argv[2];
if (!msgFile) {
	console.error('lint-commit-msg: no message file path provided');
	process.exit(0); // non-fatal
}

// Read only the text that git keeps. `git commit -v` adds a scissors line with the diff
// below it, and the editor template has comment lines that start with `#`. The first
// character of the scissors line depends on core.commentChar.
const msg = fs
	.readFileSync(msgFile, 'utf8')
	.replace(/^\S+ -+ >8 -+$[\s\S]*/m, '')
	.replace(/^#.*$/gm, '')
	.trim();

// Ignore merge commits, git's own revert messages, fixups, and WIP — these
// aren't authored prose. The match is case-sensitive (but for WIP), so that a
// conventional `revert(scope): …` title is still linted.
if (/^(Merge |Revert "|Reapply "|fixup!|squash!|amend!)/.test(msg) || /^WIP\b/i.test(msg)) {
	process.exit(0);
}

const TYPE_LIST = commitTypes.join('|');

// Full format:  type(scope)!: description  — the scope is required and the
// breaking-change `!` is optional:  type(scope): description  /  type(scope)!: …
// The type is lower case: `Feat(x): …` is rejected.
const VALID = new RegExp(`^(${TYPE_LIST})(\\([^)]+\\))(!)?: .{4,}`);

const firstLine = msg.split('\n')[0];

if (!VALID.test(firstLine)) {
	const typesPretty = commitTypes.join(' · ');
	console.error(`
✗  Commit message doesn't follow the project convention

   Expected:  <type>(<scope>): <description>
   Example:   feat(auth): add JWT-based login
   Breaking:  feat(auth)!: drop legacy tokens   (needs a BREAKING CHANGE: footer)

   Valid types: ${typesPretty}

   Your message:
   ${firstLine}
`);
	process.exit(1);
}

// ── Breaking change (`!`) requires a BREAKING CHANGE: footer ───────────────────
// A `!` after the type/scope declares a breaking change; the convention requires
// exactly one `BREAKING CHANGE: ` paragraph in the body — that text is what heads
// the changelog. Block the commit if it's missing so the signal never gets lost.
const isBreaking = new RegExp(`^(${TYPE_LIST})(\\([^)]+\\))?!:`).test(firstLine);
// The main message and each nested commit block are separate commits to release-please.
const NESTED_BLOCK = /BEGIN_NESTED_COMMIT\b([\s\S]*?)END_NESTED_COMMIT\b/g;
const mainMessage = msg.replace(NESTED_BLOCK, '');
const commitParts = [mainMessage, ...[...msg.matchAll(NESTED_BLOCK)].map((m) => m[1])];
const countBreakingFooters = (text) => (text.match(/^BREAKING[ -]CHANGE: .+/gm) || []).length;
if (isBreaking && countBreakingFooters(mainMessage) === 0) {
	console.error(`
✗  Breaking change (\`!\`) is missing its BREAKING CHANGE: footer

   A \`!\` after the type/scope marks a breaking change, so the message must
   include exactly one paragraph in the body that starts with:

       BREAKING CHANGE: <what breaks, and what consumers must do>

   That paragraph is what surfaces at the top of the changelog. Add it, or drop
   the \`!\` if the change isn't actually breaking.

   Your subject:
   ${firstLine}
`);
	process.exit(1);
}

// Release-please keeps only the last `BREAKING CHANGE: ` paragraph of a commit, so a
// second one silently removes the first from the changelog.
if (commitParts.some((part) => countBreakingFooters(part) > 1)) {
	console.error(`
✗  More than one BREAKING CHANGE: paragraph

   Release-please puts only the last one in the changelog. Join them into one
   paragraph, or put each other breaking change in its own nested commit block.

   Your subject:
   ${firstLine}
`);
	process.exit(1);
}

// ── Release-please control markers must be balanced ────────────────────────────
// Every BEGIN_<NAME> must have a matching END_<NAME> (and vice versa). Release-
// please parses these anywhere in the text, so an unmatched one silently drops or
// mangles a changelog entry. Match generically so any current or future marker
// pair is covered, not just the two documented ones.
const beginNames = [...msg.matchAll(/\bBEGIN_([A-Z][A-Z0-9_]*)\b/g)].map((m) => m[1]);
const endNames = [...msg.matchAll(/\bEND_([A-Z][A-Z0-9_]*)\b/g)].map((m) => m[1]);
const markerNames = new Set([...beginNames, ...endNames]);
const unbalanced = [];
for (const name of markerNames) {
	const opens = beginNames.filter((n) => n === name).length;
	const closes = endNames.filter((n) => n === name).length;
	if (opens !== closes) unbalanced.push(`   • ${name}: ${opens} BEGIN_ vs ${closes} END_`);
}
if (unbalanced.length) {
	console.error(`
✗  Unbalanced release-please control marker(s)

   Each BEGIN_<NAME> block must be closed by a matching END_<NAME>. Release-please
   reads these markers literally and will silently drop or mangle a changelog
   entry when one is left open:

${unbalanced.join('\n')}

   Close the block, or remove the marker if you didn't mean to use one.
`);
	process.exit(1);
}

// ── Subject style ──────────────────────────────────────────────────────────────
// The description starts with a lower-case imperative verb and has no full stop.
// It holds no `@word`, in backticks or not: release-please links `@name` in the
// changelog as a GitHub user. An `@` inside the scope, such as
// `build(@prettier/plugin-xml)`, is allowed.
const description = firstLine.replace(/^[^:]+:\s*/, '').trimEnd();
const subjectFaults = [];
if (/^[A-Z]/.test(description)) {
	subjectFaults.push('   • The description starts with an upper-case letter. Start with a lower-case verb: "add", not "Add".');
}
if (/\.$/.test(description)) {
	subjectFaults.push('   • The description ends with a full stop. Remove it.');
}
if (/(^|[^\w])@\w/.test(description)) {
	subjectFaults.push('   • The description holds an @word. Write the name without the @ ("the description tag").');
}
if (subjectFaults.length) {
	console.error(`
✗  Commit subject breaks the style rules

${subjectFaults.join('\n')}

   Your subject:
   ${firstLine}
`);
	process.exit(1);
}

// ── Nested commit titles are 72 characters or fewer ────────────────────────────
// When GitHub builds a squash message itself, it wraps each body line at 72
// characters, and release-please reads only the first line of a nested title.
const longNestedTitles = [...msg.matchAll(/BEGIN_NESTED_COMMIT\s*\n([\s\S]*?)END_NESTED_COMMIT/g)]
	.map((m) => (m[1].split('\n').find((line) => line.trim()) || '').trim())
	.filter((title) => title.length > 72);
if (longNestedTitles.length) {
	console.error(`
✗  Nested commit title is longer than 72 characters

${longNestedTitles.map((title) => `   • (${title.length}) ${title}`).join('\n')}

   Shorten each title. Do not wrap it.
`);
	process.exit(1);
}

// ── Co-author trailer and generated-by line ────────────────────────────────────
// The trailer names the generic "Claude" author, never a model or a version. A
// "Generated with Claude Code" line is not allowed: as the last paragraph it
// stops git from reading the trailers before it.
const badTrailers = [...msg.matchAll(/^Co-Authored-By:[ \t]*(.*?)[ \t]*<noreply@anthropic\.com>[ \t]*$/gim)].filter((m) => m[1] !== 'Claude').map((m) => `   • ${m[0].trim()}`);
if (badTrailers.length) {
	console.error(`
✗  Co-author trailer names a model or a version

${badTrailers.join('\n')}

   Use exactly:  Co-Authored-By: Claude <noreply@anthropic.com>
`);
	process.exit(1);
}
// Only a line that starts with the phrase counts (an emoji can come first), so
// that prose which names the line in the middle of a sentence still passes.
if (/^[^\w\n]*Generated with \[?Claude Code/im.test(msg)) {
	console.error(`
✗  Message has a "Generated with Claude Code" line

   Remove the line. The last paragraph of the message holds only trailers.
`);
	process.exit(1);
}

// Soft warnings (don't block)

// Control markers are powerful and are parsed anywhere in the text — flag their
// presence in a commit message (they normally live in PR descriptions) so an
// accidental mention doesn't quietly steer release-please.
if (markerNames.size) {
	console.warn('⚠️  commit-msg: release-please control markers present (BEGIN_…/END_…) — make sure that use is intentional');
}

if (description.length < 10) {
	console.warn('⚠️  commit-msg: description is very short — consider being more specific');
}
if (/^(update|fix|change|add|remove)$/i.test(description)) {
	console.warn('⚠️  commit-msg: description is too generic — say what was updated/fixed/changed');
}

process.exit(0);
