# Règles du dépôt — WarScripts

## Ce dépôt

La chaîne d'outils indépendante du langage WarLike : analyse lexicale, analyse syntaxique et arbre de syntaxe, livrés par lots (WS01, WS02…), avec des exemples de scripts de jeu (`examples/game-scripts/`, fichiers `.wls`) et un petit site de présentation. Module ESM sans dépendance, Node 22. Aucun moteur d'exécution existant n'est remplacé.

## Avant de proposer un changement

```sh
npm test
node --test test/game-script-examples.test.js
```

## Interdit ici

- Annoncer une vérification de types, une exécution ou un compilateur qui n'existent pas : le README dit ce qui est livré, lot par lot (WL-HONEST-001).
- Exécuter un script (`eval`, `new Function`) pour l'analyser : la chaîne lit du texte et produit des structures.
- Changer la forme de l'arbre de syntaxe ou des jetons déjà publiés sans version nouvelle et sans test (WL-COMPAT-001).
- Modifier un exemple `.wls` pour faire passer un test : les exemples sont vérifiés contre le compilateur d'Engine par leur propre workflow.
- Remplacer ou modifier le moteur de scripts de WarLike Engine depuis ce dépôt.
- Ajouter une dépendance d'exécution. Affaiblir `_headers` (WL-WEB-004).

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
