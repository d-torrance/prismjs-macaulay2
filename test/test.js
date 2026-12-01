import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import Prism from "prismjs";
import macaulay2 from "../src/macaulay2.js";

const fixtureDir = new URL("languages/macaulay2/", import.meta.url);
const iifeFile = new URL("../dist/prism-macaulay2.min.js", import.meta.url);

// refractor is optional, e.g., it is not packaged for Debian
const refractor = await import("refractor/core").then(
  (module) => module.refractor,
  () => null,
);

// Convert Prism's token stream to the simplified form used in Prism's own
// language tests: [type, content] pairs, with whitespace-only strings removed.
function simplify(tokens) {
  return tokens
    .map((token) =>
      typeof token === "string"
        ? token
        : [
            token.type,
            Array.isArray(token.content)
              ? simplify(token.content)
              : token.content,
          ],
    )
    .filter((token) => typeof token !== "string" || token.trim() !== "");
}

// Fixtures use Prism's .test format: code, expected token stream (JSON),
// and an optional description, separated by lines of dashes.
for (const file of readdirSync(fixtureDir).filter((f) => f.endsWith(".test"))) {
  test(file, () => {
    const [code, expected] = readFileSync(new URL(file, fixtureDir), "utf8")
      .replace(/\r\n/g, "\n")
      .split(/^-{10,}[ \t]*\n/m);
    assert.deepEqual(
      simplify(Prism.tokenize(code.trim(), Prism.languages.macaulay2)),
      JSON.parse(expected),
    );
  });
}

test("registers with the global Prism on import", () => {
  assert.ok(Prism.languages.macaulay2);
});

test("m2 is an alias for macaulay2", () => {
  assert.equal(Prism.languages.m2, Prism.languages.macaulay2);
});

test(
  "works with refractor",
  { skip: !refractor && "refractor is not installed" },
  () => {
    refractor.register(macaulay2);
    assert.ok(refractor.registered("macaulay2"));
    const tree = refractor.highlight("if true then 1", "m2");
    assert.deepEqual(tree.children[0].properties.className, [
      "token",
      "keyword",
    ]);
  },
);

test(
  "browser build registers with the global Prism",
  { skip: !existsSync(iifeFile) && "run `npm run build` first" },
  () => {
    const context = createContext({ Prism: { languages: {} } });
    runInContext(readFileSync(iifeFile, "utf8"), context);
    assert.ok(context.Prism.languages.macaulay2);
    assert.equal(context.Prism.languages.m2, context.Prism.languages.macaulay2);
  },
);
