needsPackage "Style"

outfile = "src/macaulay2.js"

generateGrammar(
    "generate-grammar/macaulay2.js.in",
    outfile,
    demark_"|")

-- operators (not provided by generateGrammar)
delimiters = {
    symbol (, symbol ),
    symbol [, symbol ],
    symbol {, symbol },
    symbol <|, symbol |>,
    symbol ,, symbol ;}

operators = toString \ select(values Core.Dictionary,
    k -> instance(k, Keyword)
    and not match("^[[:alnum:]]+$", toString k)
    and not isMember(k, delimiters))

-- longest first, so e.g. "//=" isn't matched as "//" then "="
operators = last \ sort apply(unique operators, s -> (-#utf8 s, s))

-- quote twice: once for the regex literal, and again because replace
-- strips backslashes from its replacement text
jsRegexQuote = s -> regexQuote replace("/", "\\\\/", regexQuote s)

output = get outfile
output = replace("@M2OPERATORS@",
    demark("|", jsRegexQuote \ operators),
    output)
outfile << output << close
