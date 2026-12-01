import { resolve } from "node:path";
import terser from "@rollup/plugin-terser";

const input = "src/macaulay2.js";

// For <script> use, nothing is exported: the grammar registers itself with
// the global Prism object.  This virtual entry imports it for that side
// effect only.
const globalEntry = "\0prism-macaulay2";
const registerGlobally = {
  name: "register-globally",
  resolveId: (id) => (id === globalEntry ? id : null),
  load: (id) =>
    id === globalEntry ? `import ${JSON.stringify(resolve(input))};` : null,
};

export default [
  {
    input,
    output: { file: "dist/index.cjs", format: "cjs", exports: "default" },
  },
  {
    input: globalEntry,
    plugins: [registerGlobally],
    output: [
      { file: "dist/prism-macaulay2.js", format: "iife" },
      {
        file: "dist/prism-macaulay2.min.js",
        format: "iife",
        plugins: [terser()],
      },
    ],
  },
];
