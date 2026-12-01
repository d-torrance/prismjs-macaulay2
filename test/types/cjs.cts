/* eslint-disable @typescript-eslint/no-require-imports -- testing the CommonJS types */

import Prism = require("prismjs");
import macaulay2 = require("prismjs-macaulay2");

macaulay2(Prism);
const displayName: string = macaulay2.displayName;

export = displayName;
