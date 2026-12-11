# WarScripts
Independent WarLike language toolchain. WS01 provides a lexer only; parser, type checking, compiler and engine migration are future milestones. No existing engine runtime is replaced.

Run `npm test` with Node 22.

## WS02 — Parser and abstract syntax tree
`parse(source)` returns an AST for primitive declarations, functions, classes, expressions, loops and conditionals. No type checking, execution, constructors or compiler yet.

## WC.WEB.01 — French conversion playground
Open `index.html` from a static HTTP server and choose WarConverter. The comparison UI calls the merged French adapter directly and exposes diagnostics, mappings, copy and .wls export. It does not execute source or claim compiler validation. Other language pairs are not yet integrated.
