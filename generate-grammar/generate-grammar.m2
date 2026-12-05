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

multiCharOperators = select(operators, s -> #utf8 s > 1)
-- these go last, in a single [...], ending with ^ since [^...] means "not these"
singleCharOperators = append(
    select(operators, s -> #utf8 s == 1 and s != "^"), "^")

-- quote twice: once for the regex literal, and again because replace
-- strips backslashes from its replacement text
jsRegexQuote = s -> regexQuote replace("/", "\\\\/", regexQuote s)

-- in [...], only \, ], and - need a backslash
jsClassQuote = s -> regexQuote(
    if isMember(s, {"\\", "]", "-"}) then "\\" | s else s)

output = get outfile
output = replace("@M2OPERATORS@",
    demark("|", append(jsRegexQuote \ multiCharOperators,
            "[" | concatenate(jsClassQuote \ singleCharOperators) | "]")),
    output)
outfile << output << close
