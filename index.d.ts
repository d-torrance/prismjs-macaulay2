/**
 * Register the Macaulay2 grammar (and its `m2` alias) with a Prism object
 * or with refractor.
 */
declare function macaulay2(Prism: { languages: object }): void;

declare namespace macaulay2 {
  const displayName: "macaulay2";
  const aliases: string[];
}

export default macaulay2;
