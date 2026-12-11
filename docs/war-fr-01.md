# WAR.FR.01 — WarScripts français / WarConverter v0.1

WarConverter is a portable language translation service, not an execution engine. The first adapter translates French WarScript source into standard WarScript. Its independent registry is deliberately separate from the French vocabulary. This prototype lives in WarScripts; it can later move into its own repository/package without a runtime dependency.

```js
import {createFrenchWarConverter} from './src/index.js';
const converter = createFrenchWarConverter();
const result = await converter.convert({
  from: 'warscript-fr', to: 'warscript',
  source: 'vide Demarrer() { Journal.Ecrire("Bonjour"); }'
});
```

The target is `void Start() { Debug.Log("Bonjour"); }`. The original source is unchanged. Comments and strings retain their exact content. French aliases are reserved in this explicit dialect; user identifiers are ASCII for compatibility with the current Engine compiler. Standard punctuation, decimal dots, and braces remain. Unsupported French API paths and unsupported literal forms are diagnosed; this is a lexical front end, not a full parser or semantic translator. No arbitrary language pair or round trip is promised. Optional target validation uses the real Engine `compileWarScript` supplied by the host (otherwise validation is explicitly not-run). Error locations are remapped to original French source.

## Architecture / next steps

- WarScripts owns the French vocabulary and source adapter.
- WarConverter owns the language-pair registry and conversion request/result contract. It never executes source.
- Engine Script Editor can inject its existing compiler and its C# converters as explicit adapters. Those integrations, browser UI, source-file extensions and C#/JavaScript/Python translation are not yet shipped.
- Future unrelated languages require grammar/AST and semantic API mapping per pair, not global text replacement. Unsupported features must produce diagnostics. No silent no-op, no guessed conversions.
