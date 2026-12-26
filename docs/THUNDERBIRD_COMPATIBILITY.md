# Couche de compatibilité Thunderbird

## Objectif

Cette couche isole les appels aux API internes de Thunderbird du métier MailPin. Elle ne cherche pas à masquer toutes les différences de version possibles ; elle fournit des contrats petits, testables et explicites pour les fonctions que MailPin utilise réellement.

Le principe est :

```text
Logique MailPin
  pins / règles / workflows / checklists / vues / analytics
                         │
                         ▼
                  PinCompatibility
                 /       |        \
                /        |         \
        messages        tags       calendar
            │             │           │
  MailServices/MailUtils  │       cal / CalEvent /
  MessageArchiver         │       CalTodo / ACL
                          │
                  MailServices.tags
                  mots-clés dossier
                         │
                         ▼
               API internes Thunderbird
```

`extension/api/pinInbox/implementation.js` reste responsable du cycle de vie de l’Experiment, de l’injection `about:3pane` et de la coordination. Il ne doit plus réimplémenter les opérations Messages, Tags ou Agenda qui appartiennent aux adaptateurs.

## Fichiers

- façade : `extension/api/pinInbox/modules/compatibility.js` ;
- messages : `extension/api/pinInbox/modules/thunderbird-messages.js` ;
- tags : `extension/api/pinInbox/modules/thunderbird-tags.js` ;
- Agenda : `extension/api/pinInbox/modules/thunderbird-calendar.js` ;
- orchestrateur : `extension/api/pinInbox/implementation.js` ;
- garde de frontière : `tests/test_thunderbird_compatibility_boundary.py` ;
- tests de contrat : `tests/thunderbird_compatibility_contract.mjs`.

## Contrat Messages

L’adaptateur Messages concentre notamment :

- l’énumération des comptes et identités ;
- le parcours de dossiers, avec repli pour les formes d’énumérateur plus anciennes ;
- la résolution d’un compte et d’un dossier ;
- la résolution bornée d’un en-tête ;
- l’enregistrement et le retrait des notifications de dossiers ;
- l’affichage d’un dossier ou d’un message ;
- l’ouverture d’une réponse ;
- l’archivage via `MessageArchiver` ;
- un instantané des capacités réellement injectées.

La résolution d’en-tête reste bornée. Une modification future ne doit pas transformer une recherche de référence en balayage illimité du profil.

## Contrat Tags

L’adaptateur Tags est la seule frontière chargée de manipuler les définitions de tags Thunderbird et les mots-clés des messages.

Invariants :

1. toutes les collisions de définitions sont vérifiées **avant** la première création ;
2. un tag existant dont le libellé ne correspond pas exactement à celui attendu par MailPin est traité comme une collision ;
3. MailPin ne renomme, n’adopte et ne supprime jamais un tag personnel ;
4. les opérations par messages sont regroupées par dossier ;
5. la désactivation retire uniquement les mots-clés et définitions dont la propriété MailPin est démontrée.

## Contrat Agenda

L’adaptateur Agenda concentre :

- l’énumération/résolution des calendriers ;
- la détection des tâches et événements supportés ;
- `readOnly`, désactivation, ACL et capacité d’écriture ;
- la conversion des dates ;
- la construction d’événements et tâches ;
- l’ajout, la modification, la lecture et la suppression d’items ;
- l’enregistrement et le retrait des observateurs Agenda ;
- un instantané des capacités disponibles.

Agenda est une capacité facultative. Une indisponibilité de `cal`, `CalEvent` ou `CalTodo` doit dégrader la fonction concernée et apparaître dans la matrice de compatibilité ; elle ne doit pas empêcher le panneau MailPin de démarrer.

## Construction de la façade

`PinCompatibility.create(dependencies)` reçoit explicitement les services privilégiés. Cette injection a deux buts :

- rendre les dépendances Thunderbird visibles à un seul endroit ;
- permettre aux tests Node de fournir des faux services déterministes sans démarrer Thunderbird.

Toute dépendance privilégiée injectée doit elle-même être importée ou définie explicitement **avant** la création de la façade. La branche a démontré pourquoi : rendre `ExtensionError` immédiatement nécessaire a révélé un identifiant global implicite et provoqué un crash de bootstrap réel. `ExtensionError` est désormais importé depuis `ExtensionUtils.sys.mjs` et une garde protège ce contrat.

Les tests de contrat ne prétendent pas remplacer un vrai Thunderbird. Ils vérifient le contrat de la couche de compatibilité et empêchent les régressions de logique avant le banc runtime.

## Ce qui reste volontairement dans l’orchestrateur

Le DOM interne `about:3pane` reste actuellement dans `implementation.js`, notamment `_setupAbout3Pane()`. Cette zone est couplée aux structures de `ThreadCard`, au `tabmail`, au menu contextuel natif et au cycle des fenêtres.

La déplacer en une seule passe serait plus risqué que bénéfique. Les futures extractions doivent être progressives et accompagnées d’un test runtime réel. L’objectif de cette consolidation est de réduire les accès directs aux services Thunderbird sans réécrire simultanément toute l’intégration graphique.

## Politique de dégradation

Une fonction facultative indisponible ne doit pas faire tomber tout MailPin.

- Messages : indispensable au fonctionnement principal ; une absence de services cœur est une incompatibilité bloquante clairement diagnostiquée.
- Tags : facultatifs et désactivés par défaut ; une absence doit neutraliser uniquement la synchronisation de tags.
- Agenda : facultatif ; une absence ou un calendrier non inscriptible doit neutraliser uniquement les actions concernées.
- UI `about:3pane` : si la structure native change, MailPin doit éviter les doubles injections, nettoyer ce qu’il a créé et produire un diagnostic technique expurgé.

## Règle pour le nouveau code

Tout nouveau code métier doit demander une opération à la façade ou à un module pur. Il ne doit pas importer ni appeler directement `MailServices`, `MailUtils`, `MessageArchiver`, `cal`, `CalEvent` ou `CalTodo` depuis une nouvelle logique métier.

Avant d’ajouter une nouvelle capacité Thunderbird :

1. identifier si elle appartient à Messages, Tags, Agenda ou à une future frontière distincte ;
2. définir le plus petit contrat nécessaire ;
3. injecter la dépendance native dans l’adaptateur ;
4. ajouter un test de contrat avec faux services ;
5. ajouter ou adapter une garde de frontière ;
6. exécuter les tests ciblés puis `npm run ci` ;
7. valider le chemin dans un vrai Thunderbird si le comportement dépend du DOM, du fournisseur ou du cycle de vie.

## Compatibilité de versions

Depuis 1.5.1, la branche 153 était la seule plage revendiquée après essais réels. MailPin 1.7.4 a étendu cette plage à Thunderbird `154.*`, 1.7.7 à `155.*` et 1.7.9 à `156.*` après validations runtime réelles. MailPin 1.7.10 porte la limite supérieure publiée à `157.*` après un smoke réel frais sur Thunderbird 157.0.1. Le minimum reste `153.0` : les essais antérieurs sur 128/140 injectaient le panneau mais ne garantissaient pas l’ouverture fiable du Dashboard via le pont MV3 Experiment → background.

Toute future adaptation de version doit rester localisée autant que possible dans ces adaptateurs et être documentée dans `docs/KNOWN_LIMITATIONS.md` et `docs/BUG_TRACKER.md` si elle corrige une régression observée. Une nouvelle version majeure Thunderbird ne doit pas être ajoutée à `strict_max_version` sans smoke réel frais lorsque l’Experiment ou le DOM interne sont concernés.

### Thunderbird 155.0 — 2 septembre 2026

Thunderbird 155.0 refuse désormais par défaut les sous-scripts `jar:`, `file:` et `moz-extension:` chargés par `loadSubScript()`. MailPin charge ses modules Experiment depuis l’XPI (`jar:file:`) ; le démarrage échouait donc avant l’injection du panneau avec `Trying to load untrusted URI`.

Le chargeur MailPin utilise maintenant `loadSubScriptWithOptions(..., {target: PIN_MODULES, allowUnsafeURL: true})`. L’opt-in est borné à `MODULE_PATHS`, liste fixe de fichiers locaux résolus sous `context.extension.rootURI`; aucune URL utilisateur ou distante n’est acceptée.

Le head pré-versionnement `2dc4fd24e303d5d9e3d5fc0275ed150b54893741` a passé QA `33687513879` et le smoke réel `33687513777` sur le binaire officiel Thunderbird 155.0. La candidate exacte `94ce4d2656df8eb9694ce794743b82c00d83e8a9` a ensuite passé QA `33688297275` et smoke réel `33688296968`. Après squash, `main` `f5d5c07a0f8d375ed7347b3a42fbc57f4bafb7fb` a repassé QA `33689155033` et smoke réel `33689155048`. Le workflow Release `33689378381` a publié `v1.7.7` depuis ce même commit. La plage publiée est `153.0` à `155.*`.

### Thunderbird 156.0 — 17 septembre 2026

Thunderbird 156.0 est sorti le 15 septembre 2026. Les notes officielles ne signalent pas de rupture WebExtension/Experiment équivalente à celle de 155, mais MailPin dépend du DOM `about:3pane` et d’une API Experiment privilégiée : la compatibilité n’est donc pas inférée. La candidate 1.7.9 relève `strict_max_version` à `156.*`, déplace le smoke sur le binaire officiel 156.0 et conserve le runtime métier inchangé. Preuves : candidate `da9d97a874f5043b43a212d09b9090ad0f77d681` — QA `35224045803` PASS, smoke réel 156.0 `35224046106` PASS ; target publié `46bb9fc27256cc143743e74e4a04fb48d48f6e85` — QA `35224161719` PASS, smoke `35224161877` PASS ; Release `35224299551` PASS.

### Thunderbird 157.0.1 — 4 octobre 2026

Thunderbird 157.0 est sorti le 30 septembre 2026 et 157.0.1 le 1er octobre. Les notes officielles 157.0/157.0.1 ne décrivent pas de rupture WebExtension/Experiment équivalente au durcissement observé en 155, mais MailPin dépend du DOM interne `about:3pane` et d’une API Experiment privilégiée : la compatibilité n’a pas été inférée. MailPin 1.7.10 relève `strict_max_version` à `157.*`, cible le binaire officiel 157.0.1 dans le smoke et conserve le runtime métier inchangé. Preuves : candidate `565f565710da6262d7a91bfbe280a943047cdc6c` — QA `37213680870` PASS, smoke réel 157.0.1 `37213680824` PASS ; target publié `704b3d5c2b35a2eceb4fbe1136b50a86dfadd6f0` — QA `37213779632`, smoke `37213779633` et CodeQL `37213779727` PASS ; Release `37214354533` PASS.

### Preuve runtime historique — Thunderbird 157

La preuve runtime publiée pour la limite supérieure est désormais Thunderbird 157.0.1 : candidate exacte `565f565710da6262d7a91bfbe280a943047cdc6c`, smoke `37213680824` PASS, puis target publié `704b3d5c2b35a2eceb4fbe1136b50a86dfadd6f0`, smoke post-merge `37213779633` PASS. Les deux jobs utilisent le binaire officiel Thunderbird 157.0.1 et geckodriver 0.37.1 vérifiés avant exécution.

Les preuves Thunderbird 154 restent historiques : la candidate versionnée `c2527b57de4775f4fd228af22b9792937e7ce6ea` avait passé QA `32300356172` et smoke réel Thunderbird 154.0 `32300356085`, puis `v1.7.4` avait été publiée sur `b74c0c7f264cf387269be0aaf18e47e99cf07600`. Les fournisseurs réseau, calendriers distants et la matrice multi-OS restent des validations distinctes.

### Thunderbird 158.0 — 15 octobre 2026

La Release officielle est 158.0 (ESR distinct : 153.5.0esr). Les notes officielles signalent des améliorations Quick Filter et des corrections Agenda/RSS ; aucune compatibilité interne n’en est déduite. La borne 157.* de 1.7.10 a provoqué un refus réel d’installation sur 158.0. La candidate 1.7.11 relève la borne à 158.* et son smoke Windows frais passe sur le binaire officiel, build 20261008005236, geckodriver 0.37.1. Le runtime reste inchangé. Critères complets et limites : [VALIDATION_REPORT_1.7.11.md](https://github.com/ussmarines/mailpin-thunderbird/blob/168608abf6516271f7440975970a2ba3a55723a3/VALIDATION_REPORT_1.7.11.md). La preuve 157 précédente reste historique, sans valeur de validation 158.

Sources : [versions](https://product-details.mozilla.org/1.0/thunderbird_versions.json), [notes 158](https://www.thunderbird.net/en-US/thunderbird/158.0/releasenotes/), [archives](https://archive.mozilla.org/pub/thunderbird/releases/158.0/).

La release `v1.7.11` cible `fce07e98e2a056f38bfc7143766a71d1f7923e44` : QA `38754897029`, smoke réel Linux 158 `38754897259`, CodeQL `38754896607` et publisher `38755293619` PASS. Artefacts publics téléchargés et vérifiés ; XPI identique à celui du smoke de cette cible.

### Thunderbird 159.0 — 27 octobre 2026

La version 159.0 a été publiée le 27 octobre 2026 ([notes officielles](https://www.thunderbird.net/en-US/thunderbird/159.0/releasenotes/)). Elle apporte notamment des correctifs IMAP/Agenda et de sécurité, sans garantie de stabilité des API internes. La candidate MailPin 1.7.12 élargit la borne de manifeste à `159.*` et déplace le smoke sur le binaire officiel 159.0 avec vérification SHA-256 ; minimum `153.0` inchangé. Le runtime métier, l’Experiment, `PinCompatibility`, le stockage et les permissions restent inchangés. Aucune compatibilité 159 n’est déclarée validée avant smoke réel sur le SHA exact.

**Publication 1.7.12 :** PR #90 QA `40755535256`, smoke réel Thunderbird 159.0 `40755535312`, CodeQL `40755524358` PASS. Après squash : target GitHub `968832d1f2db39a227e16c0f079d3ba06f669359`, QA `40755717992`, smoke `40755718258`, CodeQL `40755717952` PASS ; publisher `40755984476` PASS. Fournisseurs externes/macOS : non testés pour cette maintenance.

### Thunderbird 160.0 — 10 novembre 2026 (release 1.7.13)

Thunderbird 160.0 est sorti le 10 novembre 2026 ([notes officielles](https://www.thunderbird.net/en-US/thunderbird/160.0/releasenotes/)). MailPin 1.7.13 relève `strict_max_version` à `160.*`, sans changer l'Experiment, le DOM injecté, `PinCompatibility`, les permissions ou SQLite. PR #94 : QA `43236791295`, smoke Thunderbird 160.0 `43236791204`, CodeQL `43236785838` PASS. Après squash, cible publiée `9bc7a0ef2c28fc2547420ea4d1e6172d50e7cf0d` : QA `43237043214`, smoke réel `43237043458`, CodeQL `43237043274` PASS ; release `v1.7.13` par workflow `43237379954` PASS. Le smoke prouve l'injection et les actions essentielles sur un profil local synthétique sous Linux ; fournisseurs externes, macOS et persistance cold start ne sont pas déduits de ce gate.

### Thunderbird 161.0 — 24 novembre 2026 (release 1.7.14)

[Notes officielles](https://www.thunderbird.net/en-US/thunderbird/161.0/releasenotes/) : correctifs Quick Filter, liste native, IMAP et Manifest V3. Aucune garantie de stabilité du DOM interne ou des API privilégiées n'en est déduite. La candidate relève `strict_max_version` à `161.*` (minimum `153.0`) et cible le binaire officiel 161.0 dans le smoke SHA-256 vérifié, sans modification de l'Experiment, `PinCompatibility`, SQLite ou des permissions. La compatibilité réelle a été démontrée sur PR #96 (QA `46266379446`, smoke `46266379481`, CodeQL `46266377960` PASS), puis sur la cible publiée `9f9f2976c2c2c394aaf37f499983485246fb2083` (QA `46266509645`, smoke `46266510385`, CodeQL `46266509603` PASS). Publisher `46266639154` PASS. Scope : profil local synthétique Linux, pas de recette fournisseurs/macOS ou cold start complet.

### Thunderbird 162.0 — 8 décembre 2026 (release 1.7.15)

[Notes officielles](https://www.thunderbird.net/en-US/thunderbird/162.0/releasenotes/) : mises à jour des extensions système et correctifs d’en-têtes, Agenda et recherche ; aucune garantie de stabilité du DOM interne ou des API privilégiées. Borne publiée `162.*`, minimum `153.0` inchangé ; smoke officiel 162.0 avec vérification SHA-256. Runtime, Experiment, `PinCompatibility`, SQLite et permissions inchangés. PR #98 : QA `48366436938`, smoke `48366436727`, CodeQL `48366430028` PASS ; cible publiée `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` : QA `48366706657`, smoke réel Thunderbird 162.0 Linux `48366706475`, CodeQL `48366707180`, release `48366968912` PASS.
