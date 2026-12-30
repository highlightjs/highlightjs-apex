import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';
import hljsCore from '@highlightjs/cdn-assets/es/core.min.js';

import apexSource from '../src/languages/apex.js';
import apexEsm from '../dist/apex.es.js';
import apexEsmMin from '../dist/apex.es.min.js';
import { paint, parseTheme } from './lib/theme.js';

// The tests use the same Highlight.js package that this package ships.
const CDN = '@highlightjs/cdn-assets';
// The common bundle is a separate instance with only the common languages.
const { default: hljsCommon } = await import(`${CDN}/es/highlight.min.js`);
const COMMON_LANGUAGES = hljsCommon.listLanguages();
// cdn-assets has no bundle with all languages, so register each one.
const hljsFull = hljsCore.newInstance();
const languageDir = new URL('.', import.meta.resolve(`${CDN}/es/languages/apache.min.js`));
for (const file of await readdir(languageDir)) {
	if (!file.endsWith('.min.js')) continue;
	const { default: grammar } = await import(new URL(file, languageDir));
	hljsFull.registerLanguage(file.replace('.min.js', ''), grammar);
}

const require = createRequire(import.meta.url);
const apexCjs = require('../dist/apex.cjs');

const LANGUAGE = 'apex';
const markupDir = new URL(`./markup/${LANGUAGE}/`, import.meta.url);
const detectDir = new URL(`./detect/${LANGUAGE}/`, import.meta.url);
const demoDir = new URL('../demo/', import.meta.url);

const read = (file, folder) => readFile(new URL(file, folder), 'utf8');

/** @param {Function} grammar */
function instanceWith(grammar) {
	const hljs = hljsCore.newInstance();
	// Fail on grammar errors. Without this, Highlight.js shows plain text.
	hljs.debugMode();
	hljs.registerLanguage(LANGUAGE, grammar);
	return hljs;
}

describe('Package', () => {
	it('gives the grammar function to require(), with and without .default', () => {
		const pkg = require('../package.json');
		const main = require(`../${pkg.main}`);
		assert.equal(typeof main, 'function');
		assert.equal(main.default, main);
	});

	// Node.js finds this package by its own name with the "exports" in package.json.
	it('loads the built files with import and with require()', async () => {
		const { default: imported } = await import('highlightjs-apex');
		assert.equal(imported, apexEsm);
		assert.equal(require('highlightjs-apex'), apexCjs);
	});
});

describe('Banner', () => {
	// Projects that use this package read the Highlight.js version in the first line.
	for (const file of ['apex.cjs', 'apex.es.js', 'apex.es.min.js', 'apex.js', 'apex.min.js']) {
		it(`names the Highlight.js version in dist/${file}`, async () => {
			const { version } = JSON.parse(await read('../node_modules/@highlightjs/cdn-assets/package.json', import.meta.url));
			const [firstLine] = (await read(`../dist/${file}`, import.meta.url)).split('\n');
			assert.equal(firstLine, `/*! \`apex\` grammar compiled for Highlight.js ${version} */`);
		});
	}
});

describe('Strict mode', () => {
	// ES modules are always strict. The other files need the directive, and it works
	// only as the first statement, after comments.
	const FIRST_STATEMENT = /^(?:\s|\/\*[^*]*\*+(?:[^/*][^*]*\*+)*\/|\/\/[^\n]*\n)*"use strict";/;

	for (const file of ['apex.cjs', 'apex.js']) {
		it(`is on in dist/${file}`, async () => {
			assert.match(await read(`../dist/${file}`, import.meta.url), FIRST_STATEMENT);
		});
	}

	// The minified file is the same as the Highlight.js CDN build, which puts the
	// directive inside the function that holds the grammar.
	it('is on for the grammar in dist/apex.min.js', async () => {
		assert.match(await read('../dist/apex.min.js', import.meta.url), /\(\(\)=>\{"use strict";return /);
	});
});

/**
 * Loads a file from dist/ the way a browser does: as a classic script that finds
 * `hljs` in the global scope and registers the grammar with it.
 *
 * @param {string} file
 */
async function loadBrowserBuild(file) {
	const code = await read(`../dist/${file}`, import.meta.url);
	const hljs = hljsCore.newInstance();
	hljs.debugMode();
	vm.runInNewContext(code, { hljs });
	return hljs;
}

const highlight = (hljs, code) => hljs.highlight(code, { language: LANGUAGE });

const markupFiles = (await readdir(markupDir)).filter((file) => file.endsWith('.txt') && !file.endsWith('.expect.txt')).sort();

// `npm run test:update` writes the .expect.txt files again. Read the changes in
// them before you commit them.
if (process.env.UPDATE_MARKUP) {
	const hljs = instanceWith(apexSource);
	for (const file of markupFiles) {
		const { value } = highlight(hljs, await read(file, markupDir));
		const expectFile = file.replace(/\.txt$/, '.expect.txt');
		await writeFile(new URL(expectFile, markupDir), value);
	}
}

const builds = {
	'src/languages/apex.js': async () => instanceWith(apexSource),
	'dist/apex.cjs': async () => instanceWith(apexCjs),
	'dist/apex.es.js': async () => instanceWith(apexEsm),
	'dist/apex.js': () => loadBrowserBuild('apex.js'),
	'dist/apex.es.min.js': async () => instanceWith(apexEsmMin),
	'dist/apex.min.js': () => loadBrowserBuild('apex.min.js')
};

for (const [buildName, load] of Object.entries(builds)) {
	describe(`Apex markup (${buildName})`, () => {
		let hljs;

		before(async () => {
			hljs = await load();
		});

		for (const file of markupFiles) {
			it(`highlights ${file}`, async () => {
				const code = await read(file, markupDir);
				const expected = await read(file.replace(/\.txt$/, '.expect.txt'), markupDir);
				assert.equal(highlight(hljs, code).value.trim(), expected.trim());
			});
		}
	});
}

describe('Apex language registration', () => {
	for (const alias of ['apex', 'lightning', 'soql', 'sosl']) {
		it(`finds the grammar by the name ${alias}`, () => {
			const hljs = instanceWith(apexSource);
			assert.equal(hljs.getLanguage(alias)?.name, 'Apex');
		});
	}
});

describe('Colors of the theme monokai-apex.css', () => {
	const COLORS = {
		'#f8f8f2': 'white',
		'#949078': 'gray',
		'#ff4d4d': 'pink',
		'#a6e22e': 'green',
		'#66d9ef': 'cyan',
		'#e6db74': 'yellow',
		'#ae81ff': 'purple',
		'#fd971f': 'orange'
	};
	let theme;
	let hljs;

	before(async () => {
		theme = parseTheme(await read('../src/themes/monokai-apex.css', import.meta.url));
		hljs = instanceWith(apexSource);
	});

	it('has only valid font styles', async () => {
		const css = await read('../src/themes/monokai-apex.css', import.meta.url);
		const values = [...css.matchAll(/font-style:\s*([^;]+);/g)];
		assert.ok(values.length > 0);
		for (const [declaration, value] of values) {
			assert.match(value, /^(?:normal|italic)$/, declaration);
		}
	});

	/** Gets the color of each word and symbol, such as `['Id', 'cyan italic']`. */
	function colorsOf(code) {
		return paint(highlight(hljs, code).value, theme).flatMap(({ text, color, italic }) =>
			(text.match(/[@\w]+|[^\s\w]/g) ?? []).map((word) => [word, (COLORS[color] ?? color) + (italic ? ' italic' : '')])
		);
	}

	// Each line of the table is: code, then the color of some of its words. A word
	// that is in the code 2 times uses its first position.
	const cases = {
		// The code of assets/ApexHighlighting.png
		'an annotation': ["@SuppressWarnings('PMD')", { '@SuppressWarnings': 'cyan', '(': 'white', PMD: 'yellow' }],
		'a class': [
			'public without sharing virtual class TriggerHandler {',
			{
				public: 'pink',
				without: 'pink',
				sharing: 'pink',
				virtual: 'pink',
				class: 'pink',
				TriggerHandler: 'green',
				'{': 'white'
			}
		],
		'a collection': [
			'private static Map<String, LoopCount> loopCountMap;',
			{
				static: 'pink',
				Map: 'cyan italic',
				'<': 'white',
				String: 'cyan italic',
				',': 'white',
				LoopCount: 'cyan italic',
				'>': 'white',
				loopCountMap: 'white',
				';': 'white'
			}
		],
		'a method': [
			'public static Integer getLoopCount(String handlerName) {',
			{
				Integer: 'cyan italic',
				getLoopCount: 'green',
				'(': 'white',
				String: 'cyan italic',
				handlerName: 'orange',
				')': 'white'
			}
		],
		'method calls': [
			'return TriggerHandler.loopCountMap.get(handlerName).getCount();',
			{
				return: 'pink',
				TriggerHandler: 'white',
				'.': 'white',
				loopCountMap: 'white',
				get: 'green',
				handlerName: 'white',
				getCount: 'green'
			}
		],
		'a type in a namespace': [
			'private void setContext(System.TriggerOperation opType, Boolean testMode) {',
			{
				void: 'cyan italic',
				setContext: 'green',
				System: 'cyan italic',
				TriggerOperation: 'pink',
				opType: 'orange',
				Boolean: 'cyan italic',
				testMode: 'orange'
			}
		],
		'this and a literal': [
			'this.isTriggerExecuting = false;',
			{
				this: 'pink',
				isTriggerExecuting: 'white',
				'=': 'pink',
				false: 'purple'
			}
		],
		'a condition': [
			'if (!Trigger.isExecuting && !testMode) {',
			{
				if: 'pink',
				'!': 'pink',
				Trigger: 'cyan italic',
				'&': 'pink',
				testMode: 'white'
			}
		],
		'a number': ['return 0;', { 0: 'purple' }],
		'a comment': ['/**\n * Map of `handlerName`\n * @param handlerName The handler\n */', { Map: 'gray', '`': 'yellow', '@param': 'cyan', The: 'gray' }],
		'a parameter name in a comment': ['/** @param total The total */', { '@param': 'cyan', total: 'orange italic', The: 'gray' }],

		// Other code
		'a new inner class': ['x = new Outer.Inner(a);', { new: 'pink', Outer: 'green', Inner: 'green', a: 'white' }],
		'an Id field': ['new Account(Id = x);', { Account: 'cyan italic', Id: 'cyan italic', x: 'white' }],
		'a variable with the name id': ['Id id;', { Id: 'cyan italic', id: 'white' }],
		'a type in a namespace, in a map': ['Map<Id, Schema.RecordTypeInfo> infos;', { Schema: 'cyan italic', RecordTypeInfo: 'cyan italic' }],
		'a bind variable in SOQL': ['[SELECT Name FROM Account WHERE Id = :acct.OwnerId]', { acct: 'cyan italic', OwnerId: 'cyan italic' }],
		'a method reference in a comment': ['/** @see Outer#run */', { Outer: 'green', '#': 'green', run: 'green' }],
		'extends and implements': [
			'class A extends Base implements Queueable {',
			{
				extends: 'pink',
				Base: 'green italic',
				implements: 'pink',
				Queueable: 'green italic'
			}
		],
		'a declaration with no value': ['private Account acct;', { Account: 'cyan italic', acct: 'white' }],
		'a call to a system method': ['System.debug(value);', { System: 'cyan italic', debug: 'pink', value: 'white' }],
		'a call to a method of a system class': ['Database.insert(accounts);', { Database: 'cyan italic', insert: 'green', accounts: 'white' }],
		'a new class of a namespace': ['new System.HttpRequest();', { new: 'pink', System: 'cyan italic', HttpRequest: 'pink' }],
		'a call with no object': ['doWork(a, b);', { doWork: 'green', a: 'white', b: 'white' }],
		'an enum': ['public enum Season { WINTER }', { enum: 'pink', Season: 'green', WINTER: 'purple' }],
		'an enum value': ['LoggingLevel.ERROR', { LoggingLevel: 'cyan italic', ERROR: 'purple' }],
		'a class literal': ["Type t = Account.class;\nString s = 'a';", { class: 'pink', String: 'cyan italic', s: 'white', a: 'yellow' }],
		'a string with a variable': ["s = 'Hi ${name}\\n';", { Hi: 'yellow', name: 'white', '\\': 'purple' }],
		'a query': [
			'[SELECT Id, Name FROM Account WHERE Name = :acct.Name ORDER BY Name]',
			{
				'[': 'white',
				SELECT: 'orange italic',
				Id: 'white italic',
				FROM: 'orange italic',
				Account: 'white italic',
				'=': 'pink',
				':': 'pink',
				acct: 'cyan italic',
				ORDER: 'cyan italic'
			}
		],
		'code in a comment': [
			'/** {@code Account a; } */',
			{
				'@code': 'cyan',
				Account: 'cyan italic',
				a: 'white',
				';': 'white'
			}
		],
		'variables in the code of a comment': [
			'/**\n * @param total The total\n * @example\n * LOGGER.log(caught);\n * this.name = acct.Name;\n * @since now\n */',
			{
				total: 'orange italic',
				The: 'gray',
				LOGGER: 'white',
				log: 'green',
				caught: 'white',
				this: 'pink',
				name: 'white',
				acct: 'white',
				now: 'gray'
			}
		],
		'the options of a query': [
			"[SELECT Id FROM Account WHERE FORMULA('Amount * 2') > 5 WITH Foo(bar = 1) SET OPTIONS :Database.QueryOptions.builder()\n.withDataspace('default')\n.withHonorEmptyStrings(true)]",
			{
				FORMULA: 'cyan italic',
				Foo: 'cyan italic',
				bar: 'white italic',
				SET: 'orange italic',
				OPTIONS: 'orange italic',
				builder: 'green',
				withDataspace: 'green',
				withHonorEmptyStrings: 'green',
				true: 'purple italic'
			}
		],
		'a query that starts with a comment': ['[\n// first\n/* second */ SELECT Id FROM Account]', { first: 'gray italic', second: 'gray italic', SELECT: 'orange italic' }],
		'an escaped variable in a string': ["'${a} $${b}'", { a: 'white', b: 'yellow' }],
		'tags in the code of a comment': [
			'/**\n * @example\n * run();\n * {@link Foo} {@hidden Bar} {@madeup}\n * @custom\n */',
			{
				'@example': 'cyan',
				'@link': 'cyan',
				'@hidden': 'cyan',
				'@madeup': 'cyan',
				'@custom': 'cyan'
			}
		]
	};

	for (const [name, [code, expected]] of Object.entries(cases)) {
		it(`colors ${name}`, () => {
			const words = colorsOf(code);
			const actual = Object.fromEntries(Object.keys(expected).map((word) => [word, words.find(([text]) => text === word)?.[1]]));
			assert.deepEqual(actual, expected);
		});
	}
});

describe('Colors of the theme apex-light.css', () => {
	const BACKGROUND = '#ffffff';
	let theme;

	before(async () => {
		theme = parseTheme(await read('../src/themes/apex-light.css', import.meta.url));
	});

	/** Gets the hex value of a color, which can be a `var(--name)`. */
	const hexOf = (value) => theme.variables[/^var\((--[\w-]+)\)$/.exec(value)?.[1]] ?? value;

	/** The contrast of 2 colors: https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio */
	function contrast(a, b) {
		const [light, dark] = [a, b]
			.map((hex) => {
				const [red, green, blue] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
				return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
			})
			.sort((x, y) => y - x);
		return (light + 0.05) / (dark + 0.05);
	}

	it('has sufficient contrast for WCAG AA in each rule', () => {
		// Lines of a diff have their own background.
		const backgrounds = { 'hljs-addition': '#e6f5e6', 'hljs-deletion': '#fde8e8' };
		const rules = theme.rules.filter(({ style }) => style.color);
		assert.ok(rules.length > 0);
		for (const { compounds, style } of rules) {
			const name = compounds.map((names) => `.${names.join('.')}`).join(' ');
			const color = hexOf(style.color);
			assert.match(color, /^#[\da-f]{6}$/, name);
			const ratio = contrast(color, backgrounds[compounds.at(-1)[0]] ?? BACKGROUND);
			assert.ok(ratio >= 4.5, `${name} has the color ${color}, with a contrast of ${ratio.toFixed(2)}`);
		}
	});

	// Each line of the table is: code, then the color of some of its words.
	const cases = {
		'a method': [
			'public static Integer getLoopCount(String handlerName) {',
			{ public: '#0000cc', Integer: '#1f7a96', getLoopCount: '#800020', handlerName: '#001080', '{': '#424242' }
		],
		'a property and a literal': ['this.isDone = true;', { this: '#0000cc', isDone: '#000000', '=': '#424242', true: '#0000cc' }],
		'a string and a number': ["put('a', 5);", { a: '#995900', 5: '#0a6e52' }],
		'an annotation': ['@IsTest\nclass A {}', { '@IsTest': '#1f7a96', A: '#1f7a96' }],
		'a comment': ['/** @param total The total */', { '@param': '#471c87', total: '#001080', The: '#707070' }],
		'a query': ['[SELECT Id FROM Account WHERE Name = :acct.Name]', { SELECT: '#0000cc', Id: '#1f7a96', Account: '#1f7a96', acct: '#1f7a96' }]
	};

	for (const [name, [code, expected]] of Object.entries(cases)) {
		it(`colors ${name}`, () => {
			const words = paint(highlight(instanceWith(apexSource), code).value, theme).flatMap(({ text, color }) => (text.match(/[@\w]+|[^\s\w]/g) ?? []).map((word) => [word, color]));
			const actual = Object.fromEntries(Object.keys(expected).map((word) => [word, words.find(([text]) => text === word)?.[1]]));
			assert.deepEqual(actual, expected);
		});
	}
});

describe('HTML and Visualforce in a comment', () => {
	const theme = parseTheme('');
	const textOf = (html) =>
		paint(html, theme)
			.map(({ text }) => text)
			.join('');

	before(() => hljsFull.registerLanguage(LANGUAGE, apexSource));

	for (const [name, comment] of Object.entries({
		'{@code}': '/** {@code <div class="a"><b>Hi</b></div>} The text */',
		'@example': '/**\n * @example\n * <apex:page\n *   controller="Foo">\n *   {!name}\n * </apex:page>\n * @see Foo\n */'
	})) {
		it(`uses xml for code that starts with a tag after ${name}`, () => {
			const { value } = highlight(hljsFull, comment);
			assert.match(value, /language-xml/);
			assert.match(value, /<span class="hljs-attr">(?:class|controller)</);
			assert.equal(textOf(value), comment);
		});
	}

	it('uses Apex for all other code', () => {
		const { value } = highlight(hljsFull, "/**\n * @example\n * LOGGER.log('<b>text</b>');\n * <br>\n * {@code <br> run();}\n */");
		assert.doesNotMatch(value, /language-/);
		assert.match(value, /<span class="hljs-title function_ invoke__">log</);
	});

	it('keeps the text if the page has no xml', () => {
		const comment = '/** {@code <b>text</b>} */';
		const { value } = highlight(instanceWith(apexSource), comment);
		assert.equal(textOf(value), comment);
	});
});

describe('A query without brackets', () => {
	const html = (code) => highlight(instanceWith(apexSource), code).value;
	const SOQL = '<span class="hljs-soql">';

	for (const query of [
		"SELECT Id FROM Account WHERE Name = 'x' ORDER BY Name LIMIT 5",
		'// a comment\nselect COUNT() from Account where Id IN :ids',
		"FIND 'x' IN ALL FIELDS RETURNING Account(Id)",
		'FIND :term IN NAME FIELDS RETURNING Contact'
	]) {
		it(`gets the same scopes as with brackets: ${query}`, () => {
			const bracket = (char) => `<span class="hljs-punctuation">${char}</span>`;
			assert.equal(html(query).replace(SOQL, SOQL + bracket('[')), html(`[${query}]`).replace(`${bracket(']')}</span>`, '</span>'));
		});
	}

	for (const code of ['find(accounts);', 'Find finder = new Find();', 'selected = accounts;', 'x = 1;\nSELECT Id FROM Account']) {
		it(`does not start with: ${code}`, () => {
			assert.ok(!html(code).includes(SOQL));
		});
	}
});

describe('Apex text', () => {
	it('keeps each character of the demo files', async () => {
		const hljs = instanceWith(apexSource);
		const theme = parseTheme('');
		const files = (await readdir(demoDir)).filter((file) => /\.(?:cls|trigger|soql)$/.test(file));
		assert.ok(files.length > 0);
		for (const file of files) {
			const code = await read(file, demoDir);
			const parts = paint(highlight(hljs, code).value, theme);
			assert.equal(parts.map(({ text }) => text).join(''), code, file);
		}
	});
});

// Short samples of languages that look like Apex
const otherLanguages = {
	Java: '@RestController\npublic class OrderController extends Base implements Runnable {\n  @Autowired\n  private OrderService orders;\n\n  @Override\n  public List<Order> all() {\n    List<Order> result = new ArrayList<>();\n    for (Order order : orders.findAll()) { result.add(order); }\n    return result;\n  }\n}\n',
	'C#': 'using System;\nnamespace Shop {\n  public class Order {\n    public string Name { get; set; }\n    public decimal Total { get; private set; }\n    public override string ToString() { return $"{Name}: {Total}"; }\n  }\n}\n',
	Dart: "class Point {\n  final double x;\n  Point(this.x);\n  double distanceTo(Point other) {\n    var dx = x - other.x;\n    return sqrt(dx * dx);\n  }\n}\nvoid main() { print('hello'); }\n",
	TypeScript:
		'export class Orders {\n  private items: Map<string, Item> = new Map<string, Item>();\n  constructor(private readonly http: HttpClient) {}\n  get(id: string): Item | undefined { return this.items.get(id); }\n}\n',
	SQL: "SELECT id, name FROM account WHERE name LIKE 'A%' ORDER BY name LIMIT 10;\nINSERT INTO account (id, name) VALUES (1, 'x');\nUPDATE account SET name = 'y' WHERE id = 1;\n",
	Kotlin: 'class Greeter(val name: String) {\n  fun greet() { println("Hello, $name") }\n}\n'
};

describe('Apex detection', () => {
	// `hljs.newInstance()` has no languages, so these tests use the default
	// instance, which has every core language registered.
	before(() => hljsFull.registerLanguage(LANGUAGE, apexSource));
	after(() => hljsFull.unregisterLanguage(LANGUAGE));

	const languageSets = {
		'all languages': undefined,
		'common languages': [...COMMON_LANGUAGES, LANGUAGE]
	};

	it('detects the samples in test/detect/apex', async () => {
		for (const file of await readdir(detectDir)) {
			if (!file.endsWith('.txt')) continue;
			const code = await read(file, detectDir);
			for (const [name, languages] of Object.entries(languageSets)) {
				const { language } = hljsFull.highlightAuto(code, languages);
				assert.equal(language, LANGUAGE, `${file}, ${name}`);
			}
		}
	});

	for (const file of ['TestExample.cls', 'newSyntax2026.cls', 'samplecode.cls', 'trigger.trigger', 'soqlsamples.soql']) {
		it(`detects demo/${file}`, async function () {
			// Each run tries every language, so allow time for a slow computer.
			this.timeout(30000);
			const code = await read(file, demoDir);
			const { language } = hljsFull.highlightAuto(code);
			assert.equal(language, LANGUAGE);
		});
	}

	for (const [name, code] of Object.entries(otherLanguages)) {
		it(`does not detect ${name} as Apex`, () => {
			for (const [set, languages] of Object.entries(languageSets)) {
				const { language } = hljsFull.highlightAuto(code, languages);
				assert.notEqual(language, LANGUAGE, set);
			}
		});
	}

	it('detects a query without brackets that has a custom field', () => {
		const query = 'SELECT Id, Status__c FROM Invoice__c WHERE Active__c = true';
		assert.equal(hljsFull.highlightAuto(query).language, LANGUAGE);
	});

	it('does not reject valid Apex', async () => {
		// Without a space, `if(` was not accepted, so Apex was not detected.
		const code = await read('statements.txt', markupDir);
		const result = hljsFull.highlight(code, {
			language: LANGUAGE,
			ignoreIllegals: false
		});
		assert.equal(result.illegal, false);
	});
});

describe('Apex speed', () => {
	// The time must increase in proportion to the length of the input. If a rule
	// reads the same text again from each position, the time increases with the
	// square of the length, and each of these inputs takes many seconds. The
	// correct time is a few milliseconds, so the limit has a large margin.
	const LIMIT_MS = 3000;
	const LENGTH = 50000;
	const spaces = ' '.repeat(LENGTH);
	const inputs = {
		'spaces between words': `Account${spaces}acct;`,
		'spaces at the start of a line': `${spaces}return;`,
		'spaces after a dot': `acct.${spaces}Name`,
		'spaces before a parenthesis': `getAccount${spaces}(1)`,
		'spaces in a block comment': `/* ${spaces}b */`,
		'spaces in a line comment': `// ${spaces}b`,
		'spaces after @param': `/** @param${spaces}b */`,
		'spaces in a query': `[SELECT Id${spaces}FROM Account]`,
		'spaces after a minus sign': `a = -${spaces}5`,
		'less-than signs': 'a<'.repeat(LENGTH / 2),
		'open parentheses': '('.repeat(1000),
		'single quotes': "a'".repeat(LENGTH / 2),
		'one long word': 'a'.repeat(LENGTH),
		'names and dots': 'a.'.repeat(LENGTH / 2),
		'words and spaces': 'a '.repeat(LENGTH / 2),
		'words and new lines': 'a\n'.repeat(LENGTH / 2),
		'names and commas in a type': `Map<${'a,'.repeat(LENGTH / 2)}`,
		'asterisks in code in a comment': `/** {@code ${'\n * a'.repeat(LENGTH / 5)} */`,
		'open brackets in a comment': `/* ${'['.repeat(LENGTH)} */`,
		'open brackets and open comments in code in a comment': `/** {@code ${'[/*'.repeat(LENGTH)} */`,
		digits: '1'.repeat(LENGTH),
		'code fences in a comment': `/**${'\n * ```apex'.repeat(LENGTH / 5)} */`,
		'code fences in the code of a comment': `/** @example${'\n * ```'.repeat(LENGTH / 5)} */`,
		'blank lines': `return;${'\n'.repeat(LENGTH * 2)}return;`,
		'letters in an annotation': `@Foo(${'a'.repeat(LENGTH)})`
	};

	for (const [name, code] of Object.entries(inputs)) {
		it(`highlights a long run of ${name}`, function () {
			this.timeout(120000);
			const hljs = instanceWith(apexSource);
			const start = performance.now();
			highlight(hljs, code);
			const time = performance.now() - start;
			assert.ok(time < LIMIT_MS, `${Math.round(time)} ms`);
		});
	}
});
