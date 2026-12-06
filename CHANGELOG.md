## version 0.2.0

- Release date: 2026-12-05
- New tokens: `operator` (generated from Macaulay2's symbolic keywords),
  `number`, `punctuation`, and `boolean` (`true` and `false`, previously
  `constant`)
- Unterminated strings are highlighted to the end of input
- License banner in the grammar and themes, so bundlers keep the MIT notice
- Theme: restore `.token.net` and color `.token.boolean`
- New dark theme, `themes/prism-macaulay2-dark.css`
- The grammar template is no longer included in the package
- Fix the type declarations for CommonJS consumers when TypeScript ignores
  `exports` (e.g., `moduleResolution: node10`)

## version 0.1.0

- Release date: 2026-11-30
- Initial release, based on the Prism grammar from Macaulay2Web
