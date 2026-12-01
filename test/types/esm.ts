import Prism from "prismjs";
import macaulay2 from "prismjs-macaulay2";

macaulay2(Prism);
const displayName: string = macaulay2.displayName;
const aliases: string[] = macaulay2.aliases;

export { displayName, aliases };
