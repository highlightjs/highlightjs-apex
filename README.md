![](https://raw.githubusercontent.com/highlightjs/highlightjs-apex/main/assets/salesforce_platform.png)

# Apex - a language grammar for the [Salesforce Platform](https://developer.salesforce.com)

[![NPM](https://nodei.co/npm/highlightjs-apex.png)](https://www.npmjs.com/package/highlightjs-apex)

![Salesforce Version](https://img.shields.io/badge/Winter_27-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20Release)
![Salesforce API](https://img.shields.io/badge/68.0-0d9dda?style=flat&logo=salesforce&logoColor=white&label=Salesforce%20API)
[![npm version](https://img.shields.io/npm/v/highlightjs-apex)](https://www.npmjs.com/package/highlightjs-apex)
[![npm downloads](https://img.shields.io/npm/dt/highlightjs-apex)](https://www.npmjs.com/package/highlightjs-apex)
![install size](https://badgen.net/packagephobia/install/highlightjs-apex)
[![License](https://img.shields.io/github/license/highlightjs/highlightjs-apex)](https://github.com/highlightjs/highlightjs-apex/blob/main/LICENSE.md)
[![CDN download](https://badgen.net/badge/jsDelivr/download/blue?icon=jsdelivr)](https://cdn.jsdelivr.net/npm/highlightjs-apex/dist/apex.min.js)

<!-- [![jsDelivr CDN downloads](https://badgen.net/jsdelivr/hits/gh/highlightjs/highlightjs-apex?label=jsDelivr+CDN&color=purple)](https://www.jsdelivr.com/package/gh/highlightjs/highlightjs-apex) -->

[![open issues](https://badgen.net/github/open-issues/highlightjs/highlightjs-apex?label=issues)](https://github.com/highlightjs/highlightjs-apex/issues)

## Demo

The screenshot was captured from a webpage using `apex.min.js` from the `dist` folder and the main `highlight.min.js` library.
(Code is from [Salesforce Trigger Framework](https://dschach.github.io/salesforce-trigger-framework/))
![Demo](https://raw.githubusercontent.com/highlightjs/highlightjs-apex/main/assets/ApexHighlighting.png)
Feel free to use any css library you'd like!

## Apex code requirements

This library will highlight Apex as used in Apex classes and triggers.

## SOQL requirements

In Apex code, a SOQL query MUST be enclosed in square brackets (`[` and `]`). If the text is only a query, use the class `language-soql` or `language-sosl`. Then the query does not need the brackets, but it must be at the start of the text.

While creating a SOQL parser as a standalone sub-language (like javascript in html/Visualforce) would be ideal, this would require users to install both packages in a project and would get too messy. Each language can contain the other, so dependencies in the parsing become unwieldy.

## Highlight.js compatibility

| `highlightjs-apex` | Highlight.js |
| ------------------ | ------------ |
| Version 1          | Version 11   |

Version 2 of `highlightjs-apex` will be compatible with version 12 of Highlight.js, when version 12 is released.

### Prepare for Highlight.js 12

Highlight.js 12 will remove language auto-detection. `highlightAuto` will no longer exist, and `highlightAll` will not highlight a block that has no language. You can make these changes now, because they also work with version 11:

- Add the language to each code block: `<pre><code class="language-apex">`. For a query without brackets, use `language-soql` or `language-sosl`.
- Replace `hljs.highlightAuto(code)` with `hljs.highlight(code, { language: 'apex' })`.

If every block without a language on your page is Apex, set the language before you highlight:

```js
document.querySelectorAll("pre:not([class]) > code:not([class])").forEach((block) => block.classList.add("language-apex"));
hljs.highlightAll();
```

## Usage

Simply include the Highlight.js library in your webpage or Node app, then load this module. For more complex usage, see [highlight.js usage](https://github.com/highlightjs/highlight.js#basic-usage).

### Static website or simple usage

Simply load this module after loading Highlight.js. You'll use the minified version found in the `dist` directory. This module is just a CDN build of the language, so it will register itself as the Javascript is loaded.

For more details see [Highlight.js main page](https://github.com/highlightjs/highlight.js#highlightjs).

```html
<link rel="stylesheet" href="/path/to/themes/monokai-apex.css" />
<script type="text/javascript" src="/path/to/highlight.min.js"></script>
<script type="text/javascript" src="/path/to/apex.min.js"></script>
<script type="text/javascript">
  hljs.highlightAll();
</script>
```

You can use any stylesheet. Apex developers may want to use one of the 2 custom themes in this repository:

- `src/themes/monokai-apex.css` is a dark theme, which is based on MavensMate's Monokai.
- `src/themes/apex-light.css` is a light theme, which is based on the Highlight.js theme `vs`.

This will find and highlight code inside of `<pre><code>` tags; it tries to detect the language automatically ([Highlight.js 12 will not](#prepare-for-highlightjs-12)). If automatic detection doesn’t work for you, or you simply prefer to be explicit, you can specify the language in the `class` attribute:

```html
<pre><code class="language-apex">...</code></pre>
```

#### Ignoring a Code Block

To skip highlighting of a code block completely, use the `nohighlight` class:

```html
<pre><code class="nohighlight">...</code></pre>
```

### Using directly from the jsDelivr CDN

Common JS:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/highlightjs-apex/src/themes/monokai-apex.css" />
<script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11/build/highlight.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/highlightjs-apex/dist/apex.min.js"></script>
<script>
  hljs.highlightAll();
</script>
```

ES6 Modules:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/highlightjs-apex/src/themes/monokai-apex.css" />
<script type="module">
  import hljs from "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11/build/es/highlight.min.js";
  import hljsApex from "https://cdn.jsdelivr.net/npm/highlightjs-apex/dist/apex.es.min.js";

  hljs.registerLanguage("apex", hljsApex);
  hljs.highlightAll();
</script>
```

- More info: <https://www.jsdelivr.com/>

### Using directly from the unpkg CDN

Common JS:

```html
<link rel="stylesheet" href="https://unpkg.com/highlightjs-apex/src/themes/monokai-apex.css" />
<script src="https://unpkg.com/@highlightjs/cdn-assets@11/highlight.min.js"></script>
<script src="https://unpkg.com/highlightjs-apex/dist/apex.min.js"></script>
<script>
  hljs.highlightAll();
</script>
```

ES6 Modules:

```html
<link rel="stylesheet" href="https://unpkg.com/highlightjs-apex/src/themes/monokai-apex.css" />
<script type="module">
  import hljs from "https://unpkg.com/@highlightjs/cdn-assets@11/es/highlight.min.js";
  import hljsApex from "https://unpkg.com/highlightjs-apex/dist/apex.es.min.js";

  hljs.registerLanguage("apex", hljsApex);
  hljs.highlightAll();
</script>
```

- More info: <https://unpkg.com/>

**Note:** The CDN-hosted `highlight.min.js` file has the common languages, not every language. To get all the core languages and Apex, use the npm packages below.

### With Node or another build system

If you're using Node / Webpack / Rollup / Browserify, etc, simply load the grammar module, then register it with Highlight.js.

```bash
npm install highlight.js highlightjs-apex
# or
yarn add highlight.js highlightjs-apex
```

CommonJS:

```javascript
// load the library and ALL core languages
var hljs = require("highlight.js");
var hljsApex = require("highlightjs-apex");

hljs.registerLanguage("apex", hljsApex);
hljs.highlightAll();
```

ESM:

```javascript
// load the library and ALL core languages
import hljs from "highlight.js";
import hljsApex from "highlightjs-apex";

hljs.registerLanguage("apex", hljsApex);
hljs.highlightAll();
```

#### Node.js on the Server

`highlightAll` needs a web page. On a server, use `highlight` to get the HTML:

```javascript
var hljs = require("highlight.js");
var hljsApex = require("highlightjs-apex");

hljs.registerLanguage("apex", hljsApex);
var html = hljs.highlight("Account acct = new Account();", { language: "apex" }).value;
```

### Styles

There are many styles to choose from at [https://highlightjs.org/demo](https://highlightjs.org/demo). They can be downloaded from [the GitHub repository](https://github.com/highlightjs/highlight.js/tree/main/src/themes) and referenced from unpkg.com (see sample html above).
A great stylesheet for Apex is in this repo in the [themes folder](https://github.com/highlightjs/highlightjs-apex/tree/main/src/themes).

## Files in `dist`

| File                  | Use                                                        |
| --------------------- | ---------------------------------------------------------- |
| `dist/apex.min.js`    | Browser build that registers itself with the global `hljs` |
| `dist/apex.js`        | Browser build, not minified                                |
| `dist/apex.es.min.js` | ES module build                                            |
| `dist/apex.es.js`     | ES module build, which `import` loads                      |
| `dist/apex.cjs`       | CommonJS build, which `require('highlightjs-apex')` loads  |

`npm run build` makes all 5 files. The first line of each file names the Highlight.js version that it was built with.

## Work on this repository

### Set up

You need Node.js 22.22.1 or later, because lint-staged 17 needs that version, and Python 3 for the preview. The CI jobs use the version in `.node-version`. We recommend nvm to manage more than one Node.js version.

```bash
git clone https://github.com/highlightjs/highlightjs-apex.git
cd highlightjs-apex
npm install
```

The build and the tests use only the npm dependencies. You do not need a copy of the [Highlight.js](https://github.com/highlightjs/highlight.js) repository.

### Build

```bash
npm run build
```

This uses Rollup and terser (`rollup.config.mjs`) to make the 5 files in `dist` from `src/languages/apex.js`. The 2 minified files are the same as the files that the Highlight.js CDN build makes, and the `extra-build` CI job checks this. The files are committed, and CI checks that they match the source. After a change to the grammar, build them again and commit them.

### Test

```bash
npm test
```

The command builds `dist` first. The files in `test/markup/apex` hold the samples and the expected HTML. After a change to the grammar, write the expected HTML again, then read each change in it before you commit:

```bash
npm run test:update
```

The color tests in `test/index.js` read `src/themes/monokai-apex.css` and `src/themes/apex-light.css`. They check that each kind of word gets the correct color in those themes. They also check that the text colors of `apex-light.css` have sufficient contrast for WCAG AA.

### Preview

To see how the grammar highlights your code, start a web server in this folder:

```bash
npm run preview
```

The command prints the address of the developer page, <http://localhost:8080/tools/developer.html>. Click it in your terminal, or open it in a browser. The page shows the highlighted code, the scope of each part, and the HTML. You can select a sample file, a theme, and the grammar: the source file, the built file, or the published version. The themes come from `src/themes`, `src/styles`, and the installed `@highlightjs/cdn-assets` package. Use the published version to compare the colors before and after a change. The page always uses the language in the **Language** list, and does not detect the language.

### Format

CI runs the first command. The second command fixes the format.

```bash
npm run prettier:verify
npm run prettier
```

### Commits

`npm install` sets up the Husky git hooks:

- The `commit-msg` hook runs `scripts/lint-commit-msg.cjs`. Each commit title must be a Conventional Commit with a scope, such as `fix(grammar): show the object names in SOSL as types`.
- The `pre-commit` hook runs lint-staged, which formats the staged files with Prettier.

### Preview the next release

This shows the release pull request that Release Please would make. It changes nothing. It needs a GitHub token in `GITHUB_TOKEN`.

```bash
npm run release:preview
```

## License

Highlight.js is released under the BSD 3-Clause License. See [LICENSE](https://github.com/highlightjs/highlight.js/blob/main/LICENSE) file for details.
Highlightjs-apex is released under the MIT License. See [LICENSE](/LICENSE.md) file for details.

## Author

David Schach [https://github.com/dschach](https://github.com/dschach)

## Contribution

Feel free to create issues or (even better) pull requests.

## Links

- The official site for the Highlight.js library is <https://highlightjs.org/>.
- The Highlight.js GitHub project: <https://github.com/highlightjs/highlight.js>
- Learn more about Apex: <https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro_what_is_apex.htm>
