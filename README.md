# prismjs-macaulay2

[![npm version](https://badge.fury.io/js/prismjs-macaulay2.svg)](https://badge.fury.io/js/prismjs-macaulay2)
[![github workflow](https://github.com/d-torrance/prismjs-macaulay2/actions/workflows/build.yml/badge.svg)](https://github.com/d-torrance/prismjs-macaulay2/actions/workflows/build.yml)

[Macaulay2](https://macaulay2.com) is a software system devoted to supporting
research in algebraic geometry and commutative algebra.

[Prism](https://prismjs.com/) is a lightweight, extensible syntax highlighter.

This package provides a Prism grammar for Macaulay2. It is the grammar used to
highlight the examples in the Macaulay2 documentation. It registers itself as
the `macaulay2` language, with `m2` as an alias.

## Usage

Set the class of any `<code>` element that you want highlighted to
`language-macaulay2` (or `language-m2`):

```html
<pre><code class="language-macaulay2">
R = QQ[x, y, z, w]
monomialCurveIdeal(R, {1, 2, 3})
</code></pre>
```

### Static website

Load the grammar after Prism:

```html
<link rel="stylesheet" href="/path/to/prism.css" />
<script src="/path/to/prism.js"></script>
<script src="/path/to/prism-macaulay2.min.js"></script>
```

`prism-macaulay2.min.js` is in the `dist` directory of the npm package. It is
also available from a CDN:

```html
<script src="https://cdn.jsdelivr.net/npm/prismjs-macaulay2/dist/prism-macaulay2.min.js"></script>
```

### With Node or a bundler

Install Prism and this package:

    npm install prismjs prismjs-macaulay2

Importing the package registers the grammar with Prism:

```javascript
import Prism from "prismjs";
import "prismjs-macaulay2";

const html = Prism.highlight(
  "R = QQ[x, y]",
  Prism.languages.macaulay2,
  "macaulay2",
);
```

### With refractor

The default export follows [refractor](https://github.com/wooorm/refractor)'s
syntax convention. This means it also works with tools built on refractor,
such as [rehype-prism-plus](https://github.com/timlrx/rehype-prism-plus) and
[react-syntax-highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter):

```javascript
import { refractor } from "refractor";
import macaulay2 from "prismjs-macaulay2";

refractor.register(macaulay2);
```

### Theme

The colors used in the Macaulay2 documentation are in
`themes/prism-macaulay2.css`:

```html
<link rel="stylesheet" href="/path/to/prism-macaulay2.css" />
```

A dark version is in `themes/prism-macaulay2-dark.css`.

Both only set token colors, so they work with a site's own code styling or on
top of another Prism theme.

The grammar uses Prism's standard token names (`comment`, `string`, `keyword`,
`class-name`, `function`, `boolean`, `constant`, `number`, `operator`, and
`punctuation`), so any Prism theme works.

## Building and testing

To build the files in `dist` and the themes in `themes`, run:

    npm run build

To update the Macaulay2 symbols in `src/macaulay2.js`, e.g., after a new
release of Macaulay2, run the following command. It requires Macaulay2.

    npm run update

The template `generate-grammar/macaulay2.js.in` is included in the npm
package, so projects that need symbols from a newer Macaulay2 (such as
Macaulay2 itself, when building its documentation) can generate the grammar
themselves using the `generateGrammar` method from Macaulay2's `Style` package:

```m2
needsPackage "Style"
generateGrammar(
    "node_modules/prismjs-macaulay2/generate-grammar/macaulay2.js.in",
    "macaulay2.js",
    demark_"|")
```

To run the test suite, run:

    npm test

The tests in `test/languages/macaulay2` use the same format as
[Prism's own language tests](https://github.com/PrismJS/prism/blob/master/test-suite.html).

To check that the package's exports and type declarations resolve correctly
for its consumers, using [publint](https://publint.dev) and
[Are the Types Wrong?](https://arethetypeswrong.github.io), run:

    npm run check:package

## History

The grammar and theme were written by Paul Zinn-Justin for
[Macaulay2Web](https://github.com/pzinn/Macaulay2Web). Mahrud Sayrafi later
adapted the grammar into a template for highlighting the Macaulay2
documentation.

## License

Distributed under the [MIT License](./LICENSE).
