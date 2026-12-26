# Contributing Code

## Setup

To build highlightjs-apex, you'll need the latest long term support (LTS) release of Node and npm.
We recommend nvm to manage multiple active Node versions.

Start by cloning the source from GitHub:

    $ git clone https://github.com/highlightjs/highlightjs-apex.git

Next, install the dependencies using `npm`:

    $ npm i

## Test

To execute the tests, open a terminal and type:

    $ npm t

The files in `test/markup/apex` hold the samples and the expected HTML. After a change to the grammar, write the expected HTML again, then read each change in it before you commit:

    $ npm run test:update

The color tests in `test/index.js` read `src/styles/monokai-apex.css`. They check that each kind of word gets the correct color in that theme.

## Preview

To see the colors in a browser, type the command below, then open <http://localhost:8080/tools/developer.html>:

    $ npm run preview

## Build the distribution

The files in `dist` are committed, and the CI jobs check that they match the source. After a change to the grammar, build them again and commit them.

To build the 3 readable files, `dist/apex.cjs`, `dist/apex.es.js`, and `dist/apex.js`, type:

    $ npm run build

To build the 2 minified files, `dist/apex.min.js` and `dist/apex.es.min.js`, type:

    $ npm run build:cdn

To build all 5 files with 1 command, type:

    $ npm run build:all

The minified files come from the [Highlight.js](https://github.com/highlightjs/highlight.js) CDN build. The first time, the script clones Highlight.js into `node_modules/.cache/highlight.js`, so you do not need to clone it yourself.
