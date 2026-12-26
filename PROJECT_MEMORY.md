# Mémoire opérationnelle — MailPin

> Version source : **1.8.0**
> Dernière release publique : **1.8.0**
> MailPin 1.8.0 publiée pour Thunderbird 153.0 à 162.*
> Extension ID : `ussmarines.mailpin@addons.thunderbird.net`

## Résumé

MailPin 1.8.0 est publiée sur GitHub au commit `c29beef880b01cc7bbcbd3075837f68660f4193c`. Voir `docs/reports/VALIDATION_REPORT.md` pour les contrôles et les empreintes des fichiers. La soumission ATN reste distincte.

MailPin 1.7.15 publiée le 9 décembre 2026, compatibilité déclarée `153.0`–`162.*`. PR #98 : QA `48366436938`, smoke `48366436727`, CodeQL `48366430028` PASS ; cible publiée `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` : QA `48366706657`, smoke réel Thunderbird 162.0 Linux `48366706475`, CodeQL `48366707180`, release `48366968912` PASS.

MailPin 1.7.14 est publiée le 29 novembre 2026 sur `v1.7.14`, cible `9f9f2976c2c2c394aaf37f499983485246fb2083`. PR #96 `e7f99537420cb370aecb33e23eaed6b3451326d0` : QA `46266379446`, smoke réel Thunderbird 161.0 `46266379481`, CodeQL `46266377960` PASS. Après squash : QA `46266509645`, smoke `46266510385`, CodeQL `46266509603` PASS ; publisher `46266639154` PASS. XPI SHA-256 `4570bfa819330289ecaec08398feda1917059b658c7d3ad40a8f4c49c2b17fe0`. Runtime métier, permissions, identité, `PinCompatibility` et stockage inchangés. Voir [VALIDATION_REPORT_1.7.14.md](https://github.com/ussmarines/mailpin-thunderbird/blob/168608abf6516271f7440975970a2ba3a55723a3/VALIDATION_REPORT_1.7.14.md).

MailPin 1.7.13 est publiée sur `v1.7.13`, cible `9bc7a0ef2c28fc2547420ea4d1e6172d50e7cf0d`. PR #94 `092a3afa4d9bf495d7110f3ab0e4550114eb3634` : QA `43236791295`, smoke réel Thunderbird 160.0 `43236791204`, CodeQL `43236785838` PASS. Après squash, QA `43237043214`, smoke `43237043458` et CodeQL `43237043274` PASS ; publisher `43237379954` PASS. XPI SHA-256 `58b734de3bb8835f9fd8dc01b61115bbee3d83e8b2ebbc7ada3ec71ae93b90ec`. Le runtime métier, `PinCompatibility`, les permissions et le stockage sont inchangés. Voir [VALIDATION_REPORT_1.7.13.md](https://github.com/ussmarines/mailpin-thunderbird/blob/168608abf6516271f7440975970a2ba3a55723a3/VALIDATION_REPORT_1.7.13.md).

MailPin 1.7.12 est publiée sur `v1.7.12`, cible `968832d1f2db39a227e16c0f079d3ba06f669359`. La QA, le smoke réel Thunderbird 159.0 Linux et CodeQL ont passé sur ce target ; publisher 40755984476 PASS. Aucune modification du runtime métier ni des permissions. Détails et gates : [VALIDATION_REPORT_1.7.12.md](https://github.com/ussmarines/mailpin-thunderbird/blob/168608abf6516271f7440975970a2ba3a55723a3/VALIDATION_REPORT_1.7.12.md).


MailPin 1.7.11 est publiée sur `v1.7.11`, cible `fce07e98e2a056f38bfc7143766a71d1f7923e44`. La PR #86 et le target intégré ont passé QA, smoke réel Thunderbird 158.0 Linux et CodeQL avant le publisher canonique `38755293619`. Les artefacts publics ont été téléchargés et vérifiés ; le XPI est identique à celui de la QA/smoke du target. Les tests Windows synthétiques, la persistance et Tags/Agenda restent documentés dans [VALIDATION_REPORT_1.7.11.md](https://github.com/ussmarines/mailpin-thunderbird/blob/168608abf6516271f7440975970a2ba3a55723a3/VALIDATION_REPORT_1.7.11.md). Aucun changement métier ni soumission ATN.

MailPin est une extension Thunderbird Manifest V3 locale. La release 1.7.7 restaure la compatibilité Thunderbird 155.0 après le durcissement du chargement des sous-scripts privilégiés. Le chargeur de modules de l’Experiment utilise désormais `loadSubScriptWithOptions` avec `allowUnsafeURL: true` uniquement pour les fichiers locaux fixés dans `MODULE_PATHS` et résolus sous `context.extension.rootURI`. Aucune URL utilisateur ou distante ne construit ce chemin.

La correction conserve `PinCompatibility`, les schémas, le stockage local-first, les permissions, l’état lu/non-lu et l’absence de réseau runtime. Le correctif cold-start de 1.7.6 via `runtime.onStartup` reste inchangé et couvert par les validations courantes.

La candidate exacte `94ce4d2656df8eb9694ce794743b82c00d83e8a9` a passé la QA `33688297275` et le smoke réel Thunderbird 155.0 `33688296968`. Après squash, `main` `f5d5c07a0f8d375ed7347b3a42fbc57f4bafb7fb` a repassé la QA `33689155033` et le smoke réel Thunderbird 155.0 `33689155048`. Le workflow canonique Release `33689378381` a publié `v1.7.7` depuis ce même commit.

Les métadonnées de release exposent les empreintes suivantes : XPI `ec80836aebcb972d8148063cd4035df836e5e66a663003e7785146a7d798ce4e`, archive source `c921436872c10db42b370947f1caa701a20fac69f2f5f0a7c1fecdfd277d5d49`, asset `SHA256SUMS.txt` `3e90d12adff3b84b665a21c63bd8f1f66a706086ec7fe056c795f1148165c9dd`.

La maintenance 1.7.8 a été validée sur la candidate exacte `e48a12239c674e1f8a909b22a04c0c3266eca70e` : QA `33691697322` PASS et smoke réel Thunderbird 155.0 `33691697345` PASS. Après squash, `main`/tag target `800c07315ee7f8611f2d2fc6e12a4f2c2d74b849` a repassé QA `33691785442` PASS et smoke `33691785284` PASS. Le workflow Release `33691919194` a publié `v1.7.8`. Empreintes publiques : XPI `b007f9ad0213bb5672e5273c27b4f0d3935897fc2696922acd2e2dd673b5048e`, archive source `509076b18aef693c060983037c4277a97c65d98e13738ead351da7ef13537b9d`, `SHA256SUMS.txt` `c20e8f706bad9d688486d8143a375a5377289ccf40c3aeeb023491ed7cccc1b7`.

Thunderbird 156.0 est sorti le 15 septembre 2026. La source 1.7.9 relève `strict_max_version` à `156.*` et cible le binaire officiel 156.0 dans le smoke runtime ; aucune compatibilité 156 n’est considérée prouvée avant le PASS du smoke exact de la candidate.


La compatibilité Thunderbird 156 a été démontrée sur la candidate `da9d97a874f5043b43a212d09b9090ad0f77d681` (QA `35224045803`, smoke réel 156.0 `35224046106`) puis sur le target publié `46bb9fc27256cc143743e74e4a04fb48d48f6e85` (QA `35224161719`, smoke `35224161877`). Le workflow canonique Release `35224299551` a publié `v1.7.9`. Empreintes GitHub : XPI `41248fb7f68dde8a7858e5500e008a09248f7c3a4968b045e1f8c2d6d5839fb2`, source `b3aef29587f653433dd211dfeb7d077f44832d1b83331de26151c40c334e9397`, `SHA256SUMS.txt` `ea5f9801b5d952368290ca2754e8dbc0df3a01133759b594b59c2d812609bcb0`.

Thunderbird 157.0 est sorti le 30 septembre 2026 et 157.0.1 le 1er octobre 2026. La candidate 1.7.10 relève `strict_max_version` à `157.*` et déplace le smoke runtime sur le binaire officiel 157.0.1. Le runtime métier, les permissions, schémas, stockage et frontières privilégiées restent inchangés ; aucune compatibilité 157 n’est considérée prouvée avant le PASS du smoke exact de la candidate.

La compatibilité Thunderbird 157 a été démontrée sur la candidate `565f565710da6262d7a91bfbe280a943047cdc6c` (QA `37213680870`, smoke réel 157.0.1 `37213680824`) puis sur le target publié `704b3d5c2b35a2eceb4fbe1136b50a86dfadd6f0` (QA `37213779632`, smoke `37213779633`, CodeQL `37213779727`). Le workflow canonique Release `37214354533` a publié `v1.7.10`. Empreintes GitHub : XPI `fc0cc2ada46cce977de9ba8594b79d8f9ba065dc810be329455f998e3c729b62`, source `ecb990f72cf44c880fb4e6f819f185cd6f477dd55525bed907332627fa266e94`, `SHA256SUMS.txt` `b213b5dc7f6fa8dc89812ccb838db7889ca143915df5523689e6eb011d7f8744`.

## Invariants non négociables

1. Aucun réseau runtime, télémétrie, publicité, CDN ou code distant.
2. Épingler ne change jamais l’état lu/non lu ni les compteurs natifs.
3. Aucun corps complet de message ni contenu de pièce jointe n’est stocké.
4. Les entrées privilégiées restent bornées et normalisées.
5. SQLite reste incrémental, transactionnel et sérialisé.
6. Les listeners, observers, timers, menus, styles et nœuds injectés sont nettoyés.
7. Les tags personnels Thunderbird restent intacts ; seuls les tags MailPin possédés peuvent être gérés.
8. Aucune permission ou dépendance runtime nouvelle sans justification et test.
9. `PinCompatibility` reste la frontière des accès Messages/Tags/Agenda.
10. Organic Workspace utilise un seul stylesheet canonique pour la composition principale ; aucune feuille corrective runtime empilée n’est chargée.

## Carte complète des fichiers

- `extension/manifest.json`
- `extension/background.js`
- `extension/api/pinInbox/schema.json`
- `extension/api/pinInbox/implementation.js`
- `extension/api/pinInbox/modules/compatibility.js`
- `extension/api/pinInbox/modules/thunderbird-messages.js`
- `extension/api/pinInbox/modules/thunderbird-tags.js`
- `extension/api/pinInbox/modules/thunderbird-calendar.js`
- `extension/options/options.html`
- `extension/dashboard/dashboard.html`
- `PROJECT_MEMORY.md`
- `docs/SECURITY_BOUNDARY.md`
- `docs/BUG_TRACKER.md`
- `docs/THUNDERBIRD_COMPATIBILITY.md`
- `docs/THUNDERBIRD_TEST_BENCH.md`
- `docs/CODEX_HANDOFF.md`

## Où modifier quoi

- composition Dashboard/Options : `extension/styles/workspace.css` ;
- tokens et thèmes : `extension/styles/tokens.css`, `extension/styles/theme.js` ;
- paramètres : `extension/options/` ; dashboard : `extension/dashboard/` ;
- logique métier : `extension/api/pinInbox/modules/` ;
- frontière Thunderbird : `extension/api/pinInbox/modules/compatibility.js` et adaptateurs `thunderbird-*.js` ;
- smoke réel : `tests/thunderbird/real_smoke.py`, `.github/workflows/thunderbird-smoke.yml` ;
- publication : `release/`, `STORE_RELEASE.md`, `docs/ATN_RELEASE_CHECKLIST.md`.

## État technique courant

- source et dernière release publique 1.8.0
- compatibilité déclarée de Thunderbird 153.0 à 162.*
- permission WebExtension : `menus` uniquement ; schémas SQLite 5, settings 8, data 7 ;
- historique, édition des vues et actions groupées, sans migration ni permission supplémentaire
- vérifications et limites dans `docs/reports/VALIDATION_REPORT.md`.

## Commandes obligatoires

```bash
npm run check
npm test
npm run build
npm run ci
```

## Définition de terminé

- version source et dernière release publique déclarées sans ambiguïté ;
- tests et build verts sur le diff applicable ;
- smoke Thunderbird 162.0 réel frais sur le head versionné et après intégration ;
- cold start avec épingles persistées sans Dashboard validé ;
- aucune permission, schéma, réseau ou dépendance runtime injustifiée ;
- documentation active alignée avec les preuves exactes ;
- aucun workflow one-shot de publication laissé actif après finalisation.
