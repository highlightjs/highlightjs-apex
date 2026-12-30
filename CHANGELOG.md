# Changelog

## [1.68.6](https://github.com/highlightjs/highlightjs-apex/compare/v1.68.5...v1.68.6) (2026-12-30)


### Bug Fixes

* **grammar:** Give annotations the scope meta.annotation ([c11b6be](https://github.com/highlightjs/highlightjs-apex/commit/c11b6bebc9570266f5cc9c7adb120da1c99be0e9))
* **grammar:** Give trigger context variables the scope variable.language ([c11b6be](https://github.com/highlightjs/highlightjs-apex/commit/c11b6bebc9570266f5cc9c7adb120da1c99be0e9))
* **grammar:** Make query security access mode a keyword ([c11b6be](https://github.com/highlightjs/highlightjs-apex/commit/c11b6bebc9570266f5cc9c7adb120da1c99be0e9))


### Styles

* **theme:** Add the light theme apex-light.css ([#172](https://github.com/highlightjs/highlightjs-apex/issues/172)) ([b84e9f9](https://github.com/highlightjs/highlightjs-apex/commit/b84e9f9e081a70e4a434c4e8238b639ab1305637))
* **theme:** Show plain SOQL text in white in monokai-apex.css ([c11b6be](https://github.com/highlightjs/highlightjs-apex/commit/c11b6bebc9570266f5cc9c7adb120da1c99be0e9))

## [1.68.5](https://github.com/highlightjs/highlightjs-apex/compare/v1.68.4...v1.68.5) (2026-12-29)


### Bug Fixes

* **package:** Load the built ES module with import ([#168](https://github.com/highlightjs/highlightjs-apex/issues/168)) ([3283cb8](https://github.com/highlightjs/highlightjs-apex/commit/3283cb8e9975dfbb953457c15535fee03ede0944))


### Miscellaneous Chores

* **developer:** Show an error that stops the grammar from loading ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **gitattributes:** Name the tool that makes the dist files ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **husky:** Check commit messages and format staged files ([#170](https://github.com/highlightjs/highlightjs-apex/issues/170)) ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **npm:** Remove a settings file that has only a comment ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **prettier:** Check the format of all files ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **prettier:** Use the shared style and sort package.json ([#171](https://github.com/highlightjs/highlightjs-apex/issues/171)) ([18ac696](https://github.com/highlightjs/highlightjs-apex/commit/18ac6965afd6cda06780a75bf4b37adbd39f511c))
* **release-please:** Keep the release pull request current ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **release-please:** Remove a setting that repeats the default ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))


### Styles

* **prettier:** Format all files with the new settings ([18ac696](https://github.com/highlightjs/highlightjs-apex/commit/18ac6965afd6cda06780a75bf4b37adbd39f511c))


### Tests

* **mocha:** Fail when a test leaves a global variable ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))


### Continuous Integration

* **codeql:** Pin the checkout action to a commit ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **codeql:** Scan the workflows and all pull requests ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **dependabot:** Keep the lowest version of the Highlight.js assets ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **dependabot:** Offer only the updates that this version can use ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **dist:** Accept a beta version of Highlight.js in the dist check ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **github-actions:** Run the tests for a fork with a release branch name ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **node:** Run the workflows with Node.js 26 ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **release-please:** Stage each release on npm ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))
* **release-please:** Stop when the release token is missing ([6391a21](https://github.com/highlightjs/highlightjs-apex/commit/6391a21dd6bef6b9a88abdf5b0469d2547a339f2))

## [1.68.4](https://github.com/highlightjs/highlightjs-apex/compare/v1.68.3...v1.68.4) (2026-12-29)


### Bug Fixes

* **grammar:** Color Markdown code fences in comments as comments ([#167](https://github.com/highlightjs/highlightjs-apex/issues/167)) ([1ddcee1](https://github.com/highlightjs/highlightjs-apex/commit/1ddcee1f53f7e78c9e8778493842bda92b799d62))
* **theme:** Improve the contrast and move the theme to src/themes ([#163](https://github.com/highlightjs/highlightjs-apex/issues/163)) ([5f3e9fb](https://github.com/highlightjs/highlightjs-apex/commit/5f3e9fbc39dff4ae89f63e0fb5620d317e26305d))


### Miscellaneous Chores

* **developer:** List all themes and print the page link ([bca6ce5](https://github.com/highlightjs/highlightjs-apex/commit/bca6ce5f1a70c21fd06c42f99f8aeb8cc16280d8))
* **prettier:** Ignore the generated files ([4b2a7ca](https://github.com/highlightjs/highlightjs-apex/commit/4b2a7cae39b638f66517c0a299ece52194c47903))


### Code Refactoring

* **developer:** Remove language auto-detection from the developer page ([#165](https://github.com/highlightjs/highlightjs-apex/issues/165)) ([4b2a7ca](https://github.com/highlightjs/highlightjs-apex/commit/4b2a7cae39b638f66517c0a299ece52194c47903))


### Documentation

* **readme:** Put the work instructions in the README ([bca6ce5](https://github.com/highlightjs/highlightjs-apex/commit/bca6ce5f1a70c21fd06c42f99f8aeb8cc16280d8))
* **readme:** Say how to prepare for Highlight.js 12 ([5f3e9fb](https://github.com/highlightjs/highlightjs-apex/commit/5f3e9fbc39dff4ae89f63e0fb5620d317e26305d))


### Tests

* **markup:** Cover Markdown in comments ([bca6ce5](https://github.com/highlightjs/highlightjs-apex/commit/bca6ce5f1a70c21fd06c42f99f8aeb8cc16280d8))


### Build System

* **esbuild:** Do not run the install script ([4b2a7ca](https://github.com/highlightjs/highlightjs-apex/commit/4b2a7cae39b638f66517c0a299ece52194c47903))
* **rollup:** Build all 5 files with Rollup and terser ([#166](https://github.com/highlightjs/highlightjs-apex/issues/166)) ([bca6ce5](https://github.com/highlightjs/highlightjs-apex/commit/bca6ce5f1a70c21fd06c42f99f8aeb8cc16280d8))


### Continuous Integration

* **dependabot:** Raise the version range for each new release ([5f3e9fb](https://github.com/highlightjs/highlightjs-apex/commit/5f3e9fbc39dff4ae89f63e0fb5620d317e26305d))
* **prettier:** Check the format in CI ([bca6ce5](https://github.com/highlightjs/highlightjs-apex/commit/bca6ce5f1a70c21fd06c42f99f8aeb8cc16280d8))

## [1.68.3](https://github.com/highlightjs/highlightjs-apex/compare/v1.68.2...v1.68.3) (2026-12-26)


### Bug Fixes

* **grammar:** Correct the scopes in upsert and when statements ([ceaa306](https://github.com/highlightjs/highlightjs-apex/commit/ceaa306fc0dd78f87b71e231426c2ead3d1b86b9))
* **grammar:** Highlight a SOQL or SOSL query without brackets ([#161](https://github.com/highlightjs/highlightjs-apex/issues/161)) ([ef43313](https://github.com/highlightjs/highlightjs-apex/commit/ef4331329fcef698916d89409d02be651379e0ea))
* **grammar:** Prevent slow highlighting of blank lines and annotations ([#158](https://github.com/highlightjs/highlightjs-apex/issues/158)) ([ceaa306](https://github.com/highlightjs/highlightjs-apex/commit/ceaa306fc0dd78f87b71e231426c2ead3d1b86b9))
* **grammar:** Show the object names in SOSL as types ([#162](https://github.com/highlightjs/highlightjs-apex/issues/162)) ([74de39e](https://github.com/highlightjs/highlightjs-apex/commit/74de39eb509e78be66ae552817fc6c3e27dfe465))
* **monokai-apex:** Show strong text in bold ([ceaa306](https://github.com/highlightjs/highlightjs-apex/commit/ceaa306fc0dd78f87b71e231426c2ead3d1b86b9))


### Miscellaneous Chores

* **repository:** Remove unused files and correct the editor settings ([74de39e](https://github.com/highlightjs/highlightjs-apex/commit/74de39eb509e78be66ae552817fc6c3e27dfe465))


### Continuous Integration

* **release-please:** Test each release and publish it in a separate job ([#159](https://github.com/highlightjs/highlightjs-apex/issues/159)) ([409d23b](https://github.com/highlightjs/highlightjs-apex/commit/409d23b6838df7bccd909434ec7a02c5838ee805))

## [1.68.2](https://github.com/highlightjs/highlightjs-apex/compare/v1.68.1...v1.68.2) (2026-12-26)


### Bug Fixes

* **grammar:** Limit the comments that can come before a SOQL query ([#156](https://github.com/highlightjs/highlightjs-apex/issues/156)) ([a896ade](https://github.com/highlightjs/highlightjs-apex/commit/a896adee0f59768b90983b8e9c686288cfac04ef))
* **grammar:** Remove polynomial backtracking in SOQL FROM and doc examples ([#152](https://github.com/highlightjs/highlightjs-apex/issues/152)) ([80c9943](https://github.com/highlightjs/highlightjs-apex/commit/80c99435b45e28a4ada010279acc49cc785205a5))


### Build System

* **dist:** Add readable browser and ES module files to the package ([#154](https://github.com/highlightjs/highlightjs-apex/issues/154)) ([7efed6e](https://github.com/highlightjs/highlightjs-apex/commit/7efed6efe934214612c601ed6e1c6565034d1ecf))
* **package:** Load the README images from GitHub ([#157](https://github.com/highlightjs/highlightjs-apex/issues/157)) ([a9c5f95](https://github.com/highlightjs/highlightjs-apex/commit/a9c5f95e370a125a41129f8cdb58e573a9a782e6))


### Continuous Integration

* **release-please:** Use a personal token for release pull requests ([#155](https://github.com/highlightjs/highlightjs-apex/issues/155)) ([8482b60](https://github.com/highlightjs/highlightjs-apex/commit/8482b605beac1201ef2956c8c129272962207adf))

## [1.68.1](https://github.com/highlightjs/highlightjs-apex/compare/v1.68.0...v1.68.1) (2026-12-25)


### Bug Fixes

* **grammar:** Highlight HTML and Visualforce in comments as xml ([#150](https://github.com/highlightjs/highlightjs-apex/issues/150)) ([12157aa](https://github.com/highlightjs/highlightjs-apex/commit/12157aae892eabe64ea44857d252ee4e54d02112))

## [1.68.0](https://github.com/highlightjs/highlightjs-apex/compare/v1.66.0...v1.68.0) (2026-12-25)


### Features

* **grammar:** Rebuild the Apex grammar ([#147](https://github.com/highlightjs/highlightjs-apex/issues/147)) ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))
* **grammar:** Support FORMULA, WITH options, and SET OPTIONS in SOQL ([#149](https://github.com/highlightjs/highlightjs-apex/issues/149)) ([ce15840](https://github.com/highlightjs/highlightjs-apex/commit/ce15840e2f6fe492f18e54d9a2924c2ec6de7a52))
* **monokai-apex:** Show SOQL variables in cyan italic ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))
* **package:** Add a CommonJS build ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))


### Bug Fixes

* **grammar:** Correct literals and long call chains in a bind ([ce15840](https://github.com/highlightjs/highlightjs-apex/commit/ce15840e2f6fe492f18e54d9a2924c2ec6de7a52))
* **grammar:** Correct the RichMessaging namespace ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))
* **grammar:** Highlight queries that start with a comment ([ce15840](https://github.com/highlightjs/highlightjs-apex/commit/ce15840e2f6fe492f18e54d9a2924c2ec6de7a52))
* **grammar:** Show an escaped template variable as text ([ce15840](https://github.com/highlightjs/highlightjs-apex/commit/ce15840e2f6fe492f18e54d9a2924c2ec6de7a52))
* **grammar:** Show the code in a comment in the colors of other Apex ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))


### Miscellaneous Chores

* Release 1.68.0 ([dab9951](https://github.com/highlightjs/highlightjs-apex/commit/dab9951a82b9ca9576f908daa54119e02205fcd3))


### Styles

* **demo:** Indent the sample files with tabs ([#148](https://github.com/highlightjs/highlightjs-apex/issues/148)) ([9c40112](https://github.com/highlightjs/highlightjs-apex/commit/9c40112b0584b1ae497a54dd0eef6dfa79816156))


### Documentation

* **demo:** Add samples of the new Apex and SOQL syntax ([ce15840](https://github.com/highlightjs/highlightjs-apex/commit/ce15840e2f6fe492f18e54d9a2924c2ec6de7a52))
* **developer:** Add a preview page and describe the build ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))
* **readme:** Align the examples with the Highlight.js READMEs ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))


### Tests

* **grammar:** Test the markup, theme colors, detection, and speed ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))


### Build System

* **mocha:** Bump mocha from 11.7.5 to 12.0.3 ([#142](https://github.com/highlightjs/highlightjs-apex/issues/142)) ([6e9db22](https://github.com/highlightjs/highlightjs-apex/commit/6e9db228c1b74417872ae1388775f27d984febf9))
* **prettier-plugin-apex:** Bump prettier-plugin-apex from 2.2.6 to 2.3.0 ([#125](https://github.com/highlightjs/highlightjs-apex/issues/125)) ([4cd671f](https://github.com/highlightjs/highlightjs-apex/commit/4cd671f639e8fd96546e9319e80a15550ba0f2d5))
* **prettier-plugin-apex:** Bump prettier-plugin-apex from 2.3.0 to 3.0.0 ([#144](https://github.com/highlightjs/highlightjs-apex/issues/144)) ([70e5879](https://github.com/highlightjs/highlightjs-apex/commit/70e587918476e9920c87b78e00b1cf466413c668))
* **prettier:** Bump prettier from 3.8.1 to 3.10.3 ([#141](https://github.com/highlightjs/highlightjs-apex/issues/141)) ([231ad10](https://github.com/highlightjs/highlightjs-apex/commit/231ad10c461ce628963292ea7f574ac0dda86a69))
* **prettier:** Ignore the sample files that Prettier cannot check ([9c40112](https://github.com/highlightjs/highlightjs-apex/commit/9c40112b0584b1ae497a54dd0eef6dfa79816156))


### Continuous Integration

* **actions/checkout:** Bump actions/checkout from 6 to 7 ([#124](https://github.com/highlightjs/highlightjs-apex/issues/124)) ([5c029d5](https://github.com/highlightjs/highlightjs-apex/commit/5c029d5ece9f0036adb9e5528174db6d901cd68a))
* **actions/setup-node:** Bump actions/setup-node from 6 to 7 ([#133](https://github.com/highlightjs/highlightjs-apex/issues/133)) ([1c7ca83](https://github.com/highlightjs/highlightjs-apex/commit/1c7ca830a43ab7753d370b2be2cf5a929db7c034))
* **dependabot:** Rename the workflow file to match its purpose ([#146](https://github.com/highlightjs/highlightjs-apex/issues/146)) ([04edff7](https://github.com/highlightjs/highlightjs-apex/commit/04edff7b231fa4e73ba73702e747bf7cae8e25b1))
* **github-actions:** Correct the comment about the Prettier check ([af53191](https://github.com/highlightjs/highlightjs-apex/commit/af53191a79231571e72631750bdbe27ab5f0d527))
* **github-actions:** Run the tests and check the built files ([7360488](https://github.com/highlightjs/highlightjs-apex/commit/7360488ca07e73effb45c9ceaed8f80dabc8d2e3))

## [1.66.0](https://github.com/highlightjs/highlightjs-apex/compare/v1.5.0...v1.66.0) (2026-05-05)

### Features

- **spring26:** Update spring26/api66 ([#101](https://github.com/highlightjs/highlightjs-apex/issues/101)) ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))
- **winter26:** ApexDoc, ApexDox ([#111](https://github.com/highlightjs/highlightjs-apex/issues/111)) ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))

### Miscellaneous Chores

- Refactor JS variables ([#102](https://github.com/highlightjs/highlightjs-apex/issues/102)) ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))
- Release 1.66.0 ([4b69a02](https://github.com/highlightjs/highlightjs-apex/commit/4b69a02e7b64a1533ca283cc177e0672f514c535))

### Code Refactoring

- Javascript cleanup, some styling ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))
- **monokai-apex:** Update CSS to use tokens ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))

### Styles

- **monokai-apex:** Update references to style ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))

### Build System

- Bump prettier from 3.8.1 to 3.8.3 ([a8565a3](https://github.com/highlightjs/highlightjs-apex/commit/a8565a308920ecb168f48f3ca538f4d7df9658bb))
- **mocha:** Bump mocha from 11.1.0 to 11.2.2 ([#83](https://github.com/highlightjs/highlightjs-apex/issues/83)) ([a3e1882](https://github.com/highlightjs/highlightjs-apex/commit/a3e18827eafe409ce2f6348c158dfb7bf7fff009))
- **mocha:** Bump mocha from 11.2.2 to 11.3.0 ([#84](https://github.com/highlightjs/highlightjs-apex/issues/84)) ([9ed6af6](https://github.com/highlightjs/highlightjs-apex/commit/9ed6af6ee373b44dd064714e2212057a3c077573))
- **mocha:** Bump mocha from 11.3.0 to 11.4.0 ([#85](https://github.com/highlightjs/highlightjs-apex/issues/85)) ([4eb1412](https://github.com/highlightjs/highlightjs-apex/commit/4eb14129f1772817d87829a8cad2f2fd4dc3cd20))
- **mocha:** Bump mocha from 11.4.0 to 11.5.0 ([#86](https://github.com/highlightjs/highlightjs-apex/issues/86)) ([4491e8c](https://github.com/highlightjs/highlightjs-apex/commit/4491e8c9f19bfbc7d901d353e2afbfc97c989b66))
- **mocha:** Bump mocha from 11.5.0 to 11.6.0 ([#87](https://github.com/highlightjs/highlightjs-apex/issues/87)) ([424f8db](https://github.com/highlightjs/highlightjs-apex/commit/424f8dbb533d3fbe8b32772e702cf2a8f280a3a2))
- **mocha:** Bump mocha from 11.6.0 to 11.7.2 ([#96](https://github.com/highlightjs/highlightjs-apex/issues/96)) ([120741b](https://github.com/highlightjs/highlightjs-apex/commit/120741bf2fdd3752e16d360e08202798f076106b))
- **mocha:** Bump mocha from 11.7.2 to 11.7.5 ([#104](https://github.com/highlightjs/highlightjs-apex/issues/104)) ([6cec274](https://github.com/highlightjs/highlightjs-apex/commit/6cec274fe9e65b634973d13193ad542ce5a3aa66))
- **prettier:** Bump prettier from 3.5.3 to 3.6.2 ([#94](https://github.com/highlightjs/highlightjs-apex/issues/94)) ([6ba2916](https://github.com/highlightjs/highlightjs-apex/commit/6ba2916f1a304c1df612614ce83d682bc81fce20))
- **prettier:** Bump prettier from 3.6.2 to 3.8.1 ([#110](https://github.com/highlightjs/highlightjs-apex/issues/110)) ([0d41fd3](https://github.com/highlightjs/highlightjs-apex/commit/0d41fd32f22db9b79344268f8a5f4aa810e34d42))
- **prettier:** Bump prettier from 3.8.1 to 3.8.3 ([#114](https://github.com/highlightjs/highlightjs-apex/issues/114)) ([a8565a3](https://github.com/highlightjs/highlightjs-apex/commit/a8565a308920ecb168f48f3ca538f4d7df9658bb))
- **prettier:** Install prettier-plugin-apex for sample files ([#115](https://github.com/highlightjs/highlightjs-apex/issues/115)) ([2667c5c](https://github.com/highlightjs/highlightjs-apex/commit/2667c5c15a5b1deea55127935cc6ef566a7301c1))

### Continuous Integration

- **actions/checkout:** Bump actions/checkout from 4 to 5 ([#95](https://github.com/highlightjs/highlightjs-apex/issues/95)) ([52c5926](https://github.com/highlightjs/highlightjs-apex/commit/52c5926ad81e93d8991fdc9a0ce0b6cb2384b678))
- **actions/checkout:** Bump actions/checkout from 5 to 6 ([#105](https://github.com/highlightjs/highlightjs-apex/issues/105)) ([7706661](https://github.com/highlightjs/highlightjs-apex/commit/770666163171a5f26c18ca406b987d30c46837a2))
- **actions/setup-node:** Bump actions/setup-node from 4 to 5 ([#97](https://github.com/highlightjs/highlightjs-apex/issues/97)) ([4ee0487](https://github.com/highlightjs/highlightjs-apex/commit/4ee0487e556b1bc8f7cbde0c6b9f5570fc0cb8f1))
- **actions/setup-node:** Bump actions/setup-node from 5 to 6 ([#103](https://github.com/highlightjs/highlightjs-apex/issues/103)) ([127d285](https://github.com/highlightjs/highlightjs-apex/commit/127d285a6c888be64d382cb153b223c6cd79dcc8))
- Bump dependabot/fetch-metadata from 2 to 3 ([2b236cd](https://github.com/highlightjs/highlightjs-apex/commit/2b236cd30ac0f88f614a262569394a637f0974e0))
- Bump googleapis/release-please-action from 4 to 5 ([1221712](https://github.com/highlightjs/highlightjs-apex/commit/12217129b6309db299e38fe13439beae1df78131))
- **dependabot/fetch-metadata:** Bump dependabot/fetch-metadata from 2 to 3 ([#112](https://github.com/highlightjs/highlightjs-apex/issues/112)) ([2b236cd](https://github.com/highlightjs/highlightjs-apex/commit/2b236cd30ac0f88f614a262569394a637f0974e0))
- **dependabot:** Prevent dependabot auto-merge ([#88](https://github.com/highlightjs/highlightjs-apex/issues/88)) ([3d2ead6](https://github.com/highlightjs/highlightjs-apex/commit/3d2ead6bdb8ced24687f17707f4aa9dfe6b31a25))
- **github/codeql-action:** Bump github/codeql-action from 3 to 4 ([#100](https://github.com/highlightjs/highlightjs-apex/issues/100)) ([fca943d](https://github.com/highlightjs/highlightjs-apex/commit/fca943d5551f5ee0fbbaf9bc89cf4b5b167e2501))
- **googleapis/release-please-action:** Bump googleapis/release-please-action from 4 to 5 ([#116](https://github.com/highlightjs/highlightjs-apex/issues/116)) ([1221712](https://github.com/highlightjs/highlightjs-apex/commit/12217129b6309db299e38fe13439beae1df78131))
- **release-please:** Explicit release check to avoid accidental runs ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))
- **release-please:** Install release-please for changelog previews ([f63049c](https://github.com/highlightjs/highlightjs-apex/commit/f63049cd58b535ed9b85d7333296bae8c4f6623a))

## [1.5.0](https://github.com/highlightjs/highlightjs-apex/compare/v1.4.0...v1.5.0) (2025-03-16)

### Features

- Update summer25/api63 ([#81](https://github.com/highlightjs/highlightjs-apex/issues/81)) ([ff1a752](https://github.com/highlightjs/highlightjs-apex/commit/ff1a752b7db71ee8d8af9493685c07fc9d20d41d))

### Documentation

- Update README Salesforce version to Summer25/API63 ([99d9e90](https://github.com/highlightjs/highlightjs-apex/commit/99d9e905c614335bfe542846ce27d35bdabbadd1))

### Dependencies

- **@highlightjs/cdn-assets:** Bump @highlightjs/cdn-assets from 11.10.0 to 11.11.1 ([#74](https://github.com/highlightjs/highlightjs-apex/issues/74)) ([5c4c65c](https://github.com/highlightjs/highlightjs-apex/commit/5c4c65c0c7698c834f952ad93e74051a534626e6))
- **@highlightjs/cdn-assets:** Bump @highlightjs/cdn-assets from 11.9.0 to 11.10.0 ([#62](https://github.com/highlightjs/highlightjs-apex/issues/62)) ([cfa6b05](https://github.com/highlightjs/highlightjs-apex/commit/cfa6b05100e8197f1c047a1c49550056e1832ef7))

### Build System

- **mocha:** Bump mocha from 10.3.0 to 10.4.0 ([#54](https://github.com/highlightjs/highlightjs-apex/issues/54)) ([25b7f05](https://github.com/highlightjs/highlightjs-apex/commit/25b7f05dc4c112243b6e1d3b08e4bd378f73051d))
- **mocha:** Bump mocha from 10.4.0 to 10.5.1 ([#59](https://github.com/highlightjs/highlightjs-apex/issues/59)) ([35ea068](https://github.com/highlightjs/highlightjs-apex/commit/35ea068baebd3b93e83730628bd201fcaf273d93))
- **mocha:** Bump mocha from 10.5.1 to 10.5.2 ([#60](https://github.com/highlightjs/highlightjs-apex/issues/60)) ([3fd05a4](https://github.com/highlightjs/highlightjs-apex/commit/3fd05a4985d67e83e419458e76426e801eab7743))
- **mocha:** Bump mocha from 10.5.2 to 10.6.0 ([#61](https://github.com/highlightjs/highlightjs-apex/issues/61)) ([ca00875](https://github.com/highlightjs/highlightjs-apex/commit/ca0087512ffde39f5052b6e9e0f8460ad212d8a6))
- **mocha:** Bump mocha from 10.6.0 to 10.7.0 ([#64](https://github.com/highlightjs/highlightjs-apex/issues/64)) ([4ea71c0](https://github.com/highlightjs/highlightjs-apex/commit/4ea71c062b977f7312d8abb635d469967780a73c))
- **mocha:** Bump mocha from 10.7.0 to 10.7.3 ([#65](https://github.com/highlightjs/highlightjs-apex/issues/65)) ([68790c4](https://github.com/highlightjs/highlightjs-apex/commit/68790c4f4d0eaac632cc0447f3ae216e07ead1b8))
- **mocha:** Bump mocha from 10.7.3 to 10.8.1 ([#67](https://github.com/highlightjs/highlightjs-apex/issues/67)) ([b4f22bd](https://github.com/highlightjs/highlightjs-apex/commit/b4f22bd4432ad554c2a9604e7531dfdfb9b9ef56))
- **mocha:** Bump mocha from 10.8.1 to 10.8.2 ([#68](https://github.com/highlightjs/highlightjs-apex/issues/68)) ([0cbe946](https://github.com/highlightjs/highlightjs-apex/commit/0cbe946d5d577c5e0eade4b39e8be2e4f113edd5))
- **mocha:** Bump mocha from 10.8.2 to 11.1.0 ([#75](https://github.com/highlightjs/highlightjs-apex/issues/75)) ([73b208a](https://github.com/highlightjs/highlightjs-apex/commit/73b208a9ca190d4d153d71a5fa7c10ae234d3e88))
- **prettier:** Bump prettier from 3.2.5 to 3.3.0 ([#56](https://github.com/highlightjs/highlightjs-apex/issues/56)) ([830ea51](https://github.com/highlightjs/highlightjs-apex/commit/830ea519b5e431b77b5475df481c855ded5eea01))
- **prettier:** Bump prettier from 3.3.0 to 3.3.1 ([#57](https://github.com/highlightjs/highlightjs-apex/issues/57)) ([2ba1957](https://github.com/highlightjs/highlightjs-apex/commit/2ba195723d93da14da7003eda1c88bcadcebe777))
- **prettier:** Bump prettier from 3.3.1 to 3.3.2 ([#58](https://github.com/highlightjs/highlightjs-apex/issues/58)) ([d90ffbd](https://github.com/highlightjs/highlightjs-apex/commit/d90ffbd97984376f354a4cd7cea3d6aa9d9f0c7f))
- **prettier:** Bump prettier from 3.3.2 to 3.3.3 ([#63](https://github.com/highlightjs/highlightjs-apex/issues/63)) ([d05515f](https://github.com/highlightjs/highlightjs-apex/commit/d05515fa598a43dda9aaf63e09772a77a571fb8d))
- **prettier:** Bump prettier from 3.3.3 to 3.4.0 ([#69](https://github.com/highlightjs/highlightjs-apex/issues/69)) ([1ba199a](https://github.com/highlightjs/highlightjs-apex/commit/1ba199a7aa000fe001bafbb9a5fb17576d595061))
- **prettier:** Bump prettier from 3.4.0 to 3.4.1 ([#70](https://github.com/highlightjs/highlightjs-apex/issues/70)) ([2c098d1](https://github.com/highlightjs/highlightjs-apex/commit/2c098d18cf8e48f67600f0a5feaa0ad8512b46ed))
- **prettier:** Bump prettier from 3.4.1 to 3.4.2 ([#72](https://github.com/highlightjs/highlightjs-apex/issues/72)) ([f1eb0b3](https://github.com/highlightjs/highlightjs-apex/commit/f1eb0b3b0213b40c53d6a24d53f8732dd68f806b))
- **prettier:** Bump prettier from 3.4.2 to 3.5.0 ([#76](https://github.com/highlightjs/highlightjs-apex/issues/76)) ([b1da7b4](https://github.com/highlightjs/highlightjs-apex/commit/b1da7b4c5022651433d9c0e142597f692a642f00))
- **prettier:** Bump prettier from 3.5.0 to 3.5.1 ([#77](https://github.com/highlightjs/highlightjs-apex/issues/77)) ([88c6d01](https://github.com/highlightjs/highlightjs-apex/commit/88c6d0103fc43dc9d638164a8285000ce906f2f6))
- **prettier:** Bump prettier from 3.5.1 to 3.5.2 ([#79](https://github.com/highlightjs/highlightjs-apex/issues/79)) ([20e3ccc](https://github.com/highlightjs/highlightjs-apex/commit/20e3cccc9f71f89104a83794e1a9ad16941e2bce))
- **prettier:** Bump prettier from 3.5.2 to 3.5.3 ([#80](https://github.com/highlightjs/highlightjs-apex/issues/80)) ([aceba1a](https://github.com/highlightjs/highlightjs-apex/commit/aceba1ae9eed8492dd9a999c875066096d41a881))

### Continuous Integration

- **dependabot/fetch-metadata:** Bump dependabot/fetch-metadata from 1 to 2 ([#53](https://github.com/highlightjs/highlightjs-apex/issues/53)) ([c78c675](https://github.com/highlightjs/highlightjs-apex/commit/c78c675050027b8a0b4c701858c02b87629cdb64))
- **dependabot:** Stop dependabot auto-merge ([#78](https://github.com/highlightjs/highlightjs-apex/issues/78)) ([4c3cbb9](https://github.com/highlightjs/highlightjs-apex/commit/4c3cbb90242c35684288d5df20e8e2b1ef3471a6))
- **release-please:** Enforce sentence case for changelog entries ([c6db5d0](https://github.com/highlightjs/highlightjs-apex/commit/c6db5d05d94462bb6a15d1837466feca181e62ba))
- **release-please:** Use googleapis/release-please-action ([#66](https://github.com/highlightjs/highlightjs-apex/issues/66)) ([80b6aa0](https://github.com/highlightjs/highlightjs-apex/commit/80b6aa0e0aa076b93948aef4273b0bb519228e8f))

## [1.4.0](https://github.com/highlightjs/highlightjs-apex/compare/v1.3.5...v1.4.0) (2024-02-28)

### Features

- spring24 Apex updates ([#51](https://github.com/highlightjs/highlightjs-apex/issues/51)) ([fb5c5e6](https://github.com/highlightjs/highlightjs-apex/commit/fb5c5e6b9a5f7cdda8e60ee630a599adcafd8b5f))

### Build System

- **mocha:** bump mocha from 10.2.0 to 10.3.0 ([#50](https://github.com/highlightjs/highlightjs-apex/issues/50)) ([133be56](https://github.com/highlightjs/highlightjs-apex/commit/133be568ae8f96c3cd4161c811c4df3dcf7f08f7))

### Continuous Integration

- **release-please:** fix action logic typo ([e6436a8](https://github.com/highlightjs/highlightjs-apex/commit/e6436a8c97a54f9b62bf0ae3524e7e2f833a5df8))

## [1.3.5](https://github.com/highlightjs/highlightjs-apex/compare/v1.3.4...v1.3.5) (2024-02-06)

### Bug Fixes

- rename variable classes from debug temp names ([fa67d05](https://github.com/highlightjs/highlightjs-apex/commit/fa67d055aa2b6b97fccafc9536cbfcfdd521fc75))

## [1.3.4](https://github.com/highlightjs/highlightjs-apex/compare/v1.3.3...v1.3.4) (2024-02-06)

### Bug Fixes

- handle words starting with "this" e.g. thisAccount ([#48](https://github.com/highlightjs/highlightjs-apex/issues/48)) ([85641da](https://github.com/highlightjs/highlightjs-apex/commit/85641dadbcd734d27efbab5349ead12829075f08))

### Styles

- exclude tick-marks from comment substring highlighting ([#38](https://github.com/highlightjs/highlightjs-apex/issues/38)) ([66936f4](https://github.com/highlightjs/highlightjs-apex/commit/66936f48a856ac0fdf7dec092a6a93cbf42061c8))

### Build System

- move scripts cheatsheet ([1e1e4fc](https://github.com/highlightjs/highlightjs-apex/commit/1e1e4fcfbc8e82a6a81007573106b0b1838c7da9))
- **prettier:** bump prettier from 3.0.3 to 3.1.0 ([#37](https://github.com/highlightjs/highlightjs-apex/issues/37)) ([a3d10f4](https://github.com/highlightjs/highlightjs-apex/commit/a3d10f4d8e81c50a61c9fdbd4b49b37c9e06ba92))
- **prettier:** bump prettier from 3.1.0 to 3.1.1 ([#41](https://github.com/highlightjs/highlightjs-apex/issues/41)) ([c0621dd](https://github.com/highlightjs/highlightjs-apex/commit/c0621ddafced6db5f9e6e4d6da9c8e679797f9ed))
- **prettier:** bump prettier from 3.2.2 to 3.2.3 ([#44](https://github.com/highlightjs/highlightjs-apex/issues/44)) ([2cfc254](https://github.com/highlightjs/highlightjs-apex/commit/2cfc254ed609114d9731837fe131dbcea0f18ae8))
- **prettier:** bump prettier from 3.2.3 to 3.2.4 ([#45](https://github.com/highlightjs/highlightjs-apex/issues/45)) ([e3138e8](https://github.com/highlightjs/highlightjs-apex/commit/e3138e849ddab70a9fbd8938eca3c53dc2975d9c))

### Continuous Integration

- **google-github-actions/release-please-action:** bump google-github-actions/release-please-action from 3 to 4 ([#40](https://github.com/highlightjs/highlightjs-apex/issues/40)) ([bdd93a7](https://github.com/highlightjs/highlightjs-apex/commit/bdd93a7ace578733cc285893123a1b71e9d8aa2b))
- **release-please:** update release-please action inputs ([e49d3aa](https://github.com/highlightjs/highlightjs-apex/commit/e49d3aab5bb2beae41ea3d70a181844dc4217c89))
- **release-please:** update release-please action inputs ([3ca1068](https://github.com/highlightjs/highlightjs-apex/commit/3ca10687037926925c4e3c39c7069f53494134f9))

## [1.3.3](https://github.com/highlightjs/highlightjs-apex/compare/v1.3.2...v1.3.3) (2023-11-09)

### Bug Fixes

- include interface in class declaration ([#34](https://github.com/highlightjs/highlightjs-apex/issues/34)) ([51037bd](https://github.com/highlightjs/highlightjs-apex/commit/51037bd6589ceeb5d4e1887d3c6f0783f98206cb))
- remove unnecessary system interfaces ([c8e9b25](https://github.com/highlightjs/highlightjs-apex/commit/c8e9b25a438b3f1a8374b9dd07d44c13341ac624))

### Reverts

- "docs: add separate changelog section for dependencies" ([4483ee6](https://github.com/highlightjs/highlightjs-apex/commit/4483ee6a7b4d6df9a2354681c7304ec7726319b9))

### Code Refactoring

- soql keywords cleanup ([c8e9b25](https://github.com/highlightjs/highlightjs-apex/commit/c8e9b25a438b3f1a8374b9dd07d44c13341ac624))

### Documentation

- add separate changelog section for dependencies ([ed13712](https://github.com/highlightjs/highlightjs-apex/commit/ed1371245844e6ad14bb7345016e92ba0b5f9c68))
- include testing updates in changelog ([9a55c6a](https://github.com/highlightjs/highlightjs-apex/commit/9a55c6a3f8aa044776a51f6334467ca19597118a))

### Tests

- add page to view expected markup test code ([c8e9b25](https://github.com/highlightjs/highlightjs-apex/commit/c8e9b25a438b3f1a8374b9dd07d44c13341ac624))
- add sample soql file ([c8e9b25](https://github.com/highlightjs/highlightjs-apex/commit/c8e9b25a438b3f1a8374b9dd07d44c13341ac624))

### Build System

- include cdn-assets in package ([#35](https://github.com/highlightjs/highlightjs-apex/issues/35)) ([87b56a8](https://github.com/highlightjs/highlightjs-apex/commit/87b56a84b4fcb5e10f32ef798068a75760ca7ed5))
- use default npm registry ([87b56a8](https://github.com/highlightjs/highlightjs-apex/commit/87b56a84b4fcb5e10f32ef798068a75760ca7ed5))

### Continuous Integration

- **dependabot:** auto-rename dependabot update PRs ([#33](https://github.com/highlightjs/highlightjs-apex/issues/33)) ([ca9a5ed](https://github.com/highlightjs/highlightjs-apex/commit/ca9a5ed0e005919d3734ad55c9fda4a4106a240f))
- **dependabot:** update dependabot PRs only if opened by dependabot ([#36](https://github.com/highlightjs/highlightjs-apex/issues/36)) ([5a19c11](https://github.com/highlightjs/highlightjs-apex/commit/5a19c11376efc3e35e4134d85e1790c238d0b84f))

## [1.3.2](https://github.com/highlightjs/highlightjs-apex/compare/v1.3.1...v1.3.2) (2023-11-07)

### Code Refactoring

- **apex:** rearrange class for readability ([#29](https://github.com/highlightjs/highlightjs-apex/issues/29)) ([e73a679](https://github.com/highlightjs/highlightjs-apex/commit/e73a679f7b07b819978f49dba7c9cbb299058cdd))
- rearrange modules to better order for parsing ([#30](https://github.com/highlightjs/highlightjs-apex/issues/30)) ([b8e8a6f](https://github.com/highlightjs/highlightjs-apex/commit/b8e8a6f5700ab53107757fef6f510035cbbec0d5))

### Styles

- **monokai-sublime-apex:** update theme subscopes ([#27](https://github.com/highlightjs/highlightjs-apex/issues/27)) ([837b79f](https://github.com/highlightjs/highlightjs-apex/commit/837b79f5cd0ae7db19eaa0436c1884a31e56f95e))

## [1.3.1](https://github.com/highlightjs/highlightjs-apex/compare/v1.3.0...v1.3.1) (2023-11-02)

### Continuous Integration

- **npm:** give proper permission to upload provenance ([50fe2be](https://github.com/highlightjs/highlightjs-apex/commit/50fe2be288218c70aefe8d42c3b3750e40bbd8a1))

## [1.3.0](https://github.com/highlightjs/highlightjs-apex/compare/v1.2.1...v1.3.0) (2023-11-02)

### Features

- API 59.0 update ([#16](https://github.com/highlightjs/highlightjs-apex/issues/16)) ([0616140](https://github.com/highlightjs/highlightjs-apex/commit/061614019923e77b37927faa3943de98194099f9)), closes [#23](https://github.com/highlightjs/highlightjs-apex/issues/23)

### Styles

- **CSS:** create Monokai Sublime Apex theme ([#18](https://github.com/highlightjs/highlightjs-apex/issues/18)) ([d8a6ca1](https://github.com/highlightjs/highlightjs-apex/commit/d8a6ca196ea3c557fe8280a97001d5957dfbfa51))
- Monokai-Sublime-Apex theme has been revised ([0616140](https://github.com/highlightjs/highlightjs-apex/commit/061614019923e77b37927faa3943de98194099f9))

### Documentation

- update README ([56651b3](https://github.com/highlightjs/highlightjs-apex/commit/56651b3aeef2246b8cac89b5361b364fbfbd6be4))
- update sample code image ([e71c1b9](https://github.com/highlightjs/highlightjs-apex/commit/e71c1b95c36b500bbbf14e572fe6ae8a24eb5b56))

### Build System

- **changelog:** remove auto-changelog ([#21](https://github.com/highlightjs/highlightjs-apex/issues/21)) ([4c82447](https://github.com/highlightjs/highlightjs-apex/commit/4c82447cd030b3022157783573586ab22355467d))

### Continuous Integration

- **codeql:** limit run to js updates ([d8d11f8](https://github.com/highlightjs/highlightjs-apex/commit/d8d11f8c185a9b6253d279949c5506a044b75386))
- **npm:** add npm upload to release script ([#22](https://github.com/highlightjs/highlightjs-apex/issues/22)) ([372d827](https://github.com/highlightjs/highlightjs-apex/commit/372d827700ec50470f0aab1a530935aede88e944))
- **npm:** configure npm ([#24](https://github.com/highlightjs/highlightjs-apex/issues/24)) ([56651b3](https://github.com/highlightjs/highlightjs-apex/commit/56651b3aeef2246b8cac89b5361b364fbfbd6be4))

## [1.2.1](https://github.com/highlightjs/highlightjs-apex/compare/v1.2.0...v1.2.1) (2023-11-02)

### Miscellaneous Chores

- npm version 1.2.0 ([a5e6378](https://github.com/highlightjs/highlightjs-apex/commit/a5e637896f9065a3e9d33017ec4afe397da3a9ce))
- update package.json to v1.2.0 ([a5e6378](https://github.com/highlightjs/highlightjs-apex/commit/a5e637896f9065a3e9d33017ec4afe397da3a9ce))

### Documentation

- **changelog:** update changelog v1.2.0 ([3144fae](https://github.com/highlightjs/highlightjs-apex/commit/3144faef9f59a5a76ece758a32e9e9ad1c627064))

### Build System

- **deps-dev:** bump highlight.js from 11.7.0 to 11.8.0 ([#8](https://github.com/highlightjs/highlightjs-apex/issues/8)) ([54529fe](https://github.com/highlightjs/highlightjs-apex/commit/54529fef2bf5d388c57b1c30a8347554e5a0d7a9))
- **deps-dev:** bump prettier from 2.8.7 to 2.8.8 ([#7](https://github.com/highlightjs/highlightjs-apex/issues/7)) ([9edcca2](https://github.com/highlightjs/highlightjs-apex/commit/9edcca2f84ff243169b53c20417fba6b62690df7))
- **deps-dev:** bump prettier from 2.8.8 to 3.0.0 ([f866c97](https://github.com/highlightjs/highlightjs-apex/commit/f866c97e33a79186ca05fbd42bd5cb1c92190693))
- **deps-dev:** bump prettier from 3.0.0 to 3.0.1 ([#10](https://github.com/highlightjs/highlightjs-apex/issues/10)) ([ae6770e](https://github.com/highlightjs/highlightjs-apex/commit/ae6770e35937724db68838182e18384eabe96f50))
- **deps-dev:** bump prettier from 3.0.1 to 3.0.2 ([#12](https://github.com/highlightjs/highlightjs-apex/issues/12)) ([e1f490a](https://github.com/highlightjs/highlightjs-apex/commit/e1f490a4774d6f3511d973b2941fe15479a875be))
- **deps-dev:** bump prettier from 3.0.2 to 3.0.3 ([#13](https://github.com/highlightjs/highlightjs-apex/issues/13)) ([d2f1a6f](https://github.com/highlightjs/highlightjs-apex/commit/d2f1a6fb8b7a84955ce4afeb15a58679635e01a5))
- **deps:** bump highlight.js from 11.8.0 to 11.9.0 ([#15](https://github.com/highlightjs/highlightjs-apex/issues/15)) ([b20db94](https://github.com/highlightjs/highlightjs-apex/commit/b20db945a66300b22c83376e7fa7fcb475ed2d95))
- include highlight.js as dependency ([#11](https://github.com/highlightjs/highlightjs-apex/issues/11)) ([1026749](https://github.com/highlightjs/highlightjs-apex/commit/102674904a76ba7f5965e2a352bfca54fe88a302))

### Continuous Integration

- **deps:** bump actions/checkout from 3 to 4 ([#14](https://github.com/highlightjs/highlightjs-apex/issues/14)) ([c237011](https://github.com/highlightjs/highlightjs-apex/commit/c237011d196497504424bad0b4c2f912a21ec323))
- **release-please:** implement Release-Please for changelog ([#17](https://github.com/highlightjs/highlightjs-apex/issues/17)) ([c81e1ee](https://github.com/highlightjs/highlightjs-apex/commit/c81e1eeea7079f602d7d5799b103ce1cb49546cd))

## [v1.2.0](https://github.com/highlightjs/highlightjs-apex/compare/v1.1.1...v1.2.0) - 2023-03-29

### Merged

- build(deps): bump highlight.js from 11.8.0 to 11.9.0 [`#15`](https://github.com/highlightjs/highlightjs-apex/pull/15)
- ci(deps): bump actions/checkout from 3 to 4 [`#14`](https://github.com/highlightjs/highlightjs-apex/pull/14)
- build(deps-dev): bump prettier from 3.0.2 to 3.0.3 [`#13`](https://github.com/highlightjs/highlightjs-apex/pull/13)
- build(deps-dev): bump prettier from 3.0.1 to 3.0.2 [`#12`](https://github.com/highlightjs/highlightjs-apex/pull/12)
- build: include highlight.js as dependency [`#11`](https://github.com/highlightjs/highlightjs-apex/pull/11)
- build(deps-dev): bump prettier from 3.0.0 to 3.0.1 [`#10`](https://github.com/highlightjs/highlightjs-apex/pull/10)
- build(deps-dev): bump prettier from 2.8.8 to 3.0.0 [`#9`](https://github.com/highlightjs/highlightjs-apex/pull/9)
- build(deps-dev): bump highlight.js from 11.7.0 to 11.8.0 [`#8`](https://github.com/highlightjs/highlightjs-apex/pull/8)
- build(deps-dev): bump prettier from 2.8.7 to 2.8.8 [`#7`](https://github.com/highlightjs/highlightjs-apex/pull/7)

### Commits

- begin npm setup [`284b7df`](https://github.com/highlightjs/highlightjs-apex/commit/284b7dff2a4008f749b7852d1dad08a04680e9f1)
- docs(changelog): update changelog v1.2.0 [`3144fae`](https://github.com/highlightjs/highlightjs-apex/commit/3144faef9f59a5a76ece758a32e9e9ad1c627064)
- chore: update package.json to v1.2.0 [`e2af1e6`](https://github.com/highlightjs/highlightjs-apex/commit/e2af1e67e63a2645faa9b75eb1fbf47a19b3b79b)

## [v1.1.1](https://github.com/highlightjs/highlightjs-apex/compare/v1.1.0...v1.1.1) - 2023-03-29

### Merged

- feat(auto-changelog): configure auto-changelog [`#6`](https://github.com/highlightjs/highlightjs-apex/pull/6)
- build(deps-dev): bump prettier from 2.8.4 to 2.8.7 [`#5`](https://github.com/highlightjs/highlightjs-apex/pull/5)
- feat: update to Spring 23 (API 57.0) [`#4`](https://github.com/highlightjs/highlightjs-apex/pull/4)

### Commits

- Create codeql.yml [`8f1af08`](https://github.com/highlightjs/highlightjs-apex/commit/8f1af08fa31f515393cc73ae9f29fa53d6b6eb42)
- Create dependabot.yml [`c5da832`](https://github.com/highlightjs/highlightjs-apex/commit/c5da8326601a3c8feff1fb835ff4011c968a6135)
- docs(changelog): update changelog v1.2.0 [`3144fae`](https://github.com/highlightjs/highlightjs-apex/commit/3144faef9f59a5a76ece758a32e9e9ad1c627064)
- Readme typo [`faf2998`](https://github.com/highlightjs/highlightjs-apex/commit/faf2998257fbfa87cbe1a7138b2a0d32b8e7dcfa)

## [v1.1.0](https://github.com/highlightjs/highlightjs-apex/compare/v1.0.0...v1.1.0) - 2022-06-02

### Commits

- Release v1.1.0 [`06b9ea5`](https://github.com/highlightjs/highlightjs-apex/commit/06b9ea597d6042d385e4f6b0fccb71a0aa1b82e6)
- CDN version update [`9e267ab`](https://github.com/highlightjs/highlightjs-apex/commit/9e267abb5a013492e98169e91cbdce3b641aaa3e)
- README [`5cafe0c`](https://github.com/highlightjs/highlightjs-apex/commit/5cafe0c903d606f96412cee9302f25c645870281)

## v1.0.0 - 2022-05-31

### Merged

- NPM packaging [`#1`](https://github.com/highlightjs/highlightjs-apex/pull/1)

### Commits

- Initial release [`6541736`](https://github.com/highlightjs/highlightjs-apex/commit/6541736558de97458314f942ab048eb4f17b9d9b)
- CDN version update [`a1de575`](https://github.com/highlightjs/highlightjs-apex/commit/a1de57573cfa1d83029b635908c5d1bc70987c88)
- README [`1d14980`](https://github.com/highlightjs/highlightjs-apex/commit/1d14980b3c65a7edb2db38b8b41ca7487ac5660e)
- Update README.md [`c23f0b9`](https://github.com/highlightjs/highlightjs-apex/commit/c23f0b942c60151ab62223fe6352fb7a6605a483)
- README [`cc8ba72`](https://github.com/highlightjs/highlightjs-apex/commit/cc8ba727750a3d4dfa4325a01abb335dcbb2d21c)
- Changelog [`7630f8b`](https://github.com/highlightjs/highlightjs-apex/commit/7630f8bbeb31f6c7c708a91d6593658e56a03fbc)
- Sample code update [`313d768`](https://github.com/highlightjs/highlightjs-apex/commit/313d7685eac440d47f9cfd7b4a70d2ab1b1d2796)
- revert gitignore [`5ba665f`](https://github.com/highlightjs/highlightjs-apex/commit/5ba665f56b2b3a01813848cc0eb95aee462ca8b4)
- Patch script [`ad35f1e`](https://github.com/highlightjs/highlightjs-apex/commit/ad35f1efd86a9544e2a115cc45a47aff6310a17e)
- README update [`5f00ee2`](https://github.com/highlightjs/highlightjs-apex/commit/5f00ee2ba998c3c09bdbce47a6fec7f7668e90cf)
