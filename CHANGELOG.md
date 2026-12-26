# Journal des modifications

## 1.8.0 — Historique et vues enregistrées

- Consultez l’historique par pages depuis le tableau de bord et exportez l’ensemble des résultats.
- Modifiez une vue enregistrée sans la recréer. MailPin détecte les modifications concurrentes pour éviter d’écraser une version plus récente.
- Les rappels prennent moins de place dans le panneau Thunderbird. La mise en veille conserve les identifiants longs des messages.
- Les relances sans réponse et les modèles utilisent désormais les mêmes actions dans le tableau de bord et dans les tests. Le nettoyage de l’API conserve les fonctions métier.
- Thunderbird 153.0 à 162.*. Aucune nouvelle permission, dépendance embarquée ou migration de stockage.

## 1.7.15 — compatibilité Thunderbird 162 (9 décembre 2026)

- relève la borne supérieure déclarée de `161.*` à `162.*`, minimum `153.0` inchangé ;
- cible Thunderbird 162.0 officiel (8 décembre 2026) dans le smoke réel existant avec vérification SHA-256 ;
- conserve le runtime, l’Experiment, l’identité publique, `PinCompatibility`, les permissions, les schémas, SQLite et la politique locale inchangés ;
- PR #98 : QA `48366436938`, smoke `48366436727`, CodeQL `48366430028` PASS ; cible publiée `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` : QA `48366706657`, smoke réel Thunderbird 162.0 Linux `48366706475`, CodeQL `48366707180`, release `48366968912` PASS. Les digests des trois artefacts publiés correspondent aux builds validés.

## 1.7.14 — compatibilité Thunderbird 161 (29 novembre 2026)

- relève la borne supérieure déclarée de `160.*` à `161.*`, minimum `153.0` inchangé ;
- cible Thunderbird 161.0 officiel (24 novembre 2026) dans le smoke réel existant avec vérification SHA-256 ;
- conserve le runtime, l’Experiment, l’identité publique, `PinCompatibility`, les permissions, les schémas, SQLite et la politique locale inchangés ;
- QA Linux/Windows, smoke réel Thunderbird 161.0 et CodeQL PASS sur PR #96 puis sur `9f9f2976c2c2c394aaf37f499983485246fb2083` ; release GitHub `v1.7.14` publiée par le workflow `46266639154`, digests XPI et source identiques aux builds validés.

## 1.7.13 — compatibilité Thunderbird 160 (12 novembre 2026)

- relève la borne supérieure déclarée du manifeste de `159.*` à `160.*`, minimum `153.0` inchangé ;
- cible Thunderbird 160.0 officiel (sortie le 10 novembre 2026) dans le smoke réel existant avec vérification SHA-256 ;
- conserve le runtime, l’Experiment, l’identité publique, `PinCompatibility`, les permissions, les schémas, SQLite et la politique locale inchangés ;
- QA Linux/Windows, smoke réel Thunderbird 160.0 et CodeQL PASS sur PR #94 et sur le commit de `main` `9bc7a0ef2c28fc2547420ea4d1e6172d50e7cf0d` ; release GitHub `v1.7.13` publiée par le workflow `43237379954`.

## 1.7.12 — compatibilité Thunderbird 159

- relève la limite déclarée à `159.*` (minimum `153.0` inchangé) ;
- déplace le smoke réel sur le binaire officiel Thunderbird `159.0` avec vérification SHA-256 ;
- conserve le runtime, l’identité, les permissions, les schémas, SQLite et `PinCompatibility` inchangés ;
- QA Linux/Windows, smoke réel Thunderbird 159.0 et CodeQL PASS sur la cible `968832d1f2db39a227e16c0f079d3ba06f669359` ; release GitHub v1.7.12 publiée le 28 octobre 2026.

## 1.7.11 — candidate de compatibilité Thunderbird 158

- relève la borne déclarée à `158.*`, minimum `153.0` inchangé ;
- cible Thunderbird 158.0 dans le smoke existant, avec SHA-256 officiel et geckodriver 0.37.1 inchangés ;
- conserve le runtime métier, les permissions, l’identité, les schémas, SQLite et `PinCompatibility` ;
- candidate locale non publiée : voir [VALIDATION_REPORT_1.7.11.md](https://github.com/ussmarines/mailpin-thunderbird/blob/168608abf6516271f7440975970a2ba3a55723a3/VALIDATION_REPORT_1.7.11.md) pour les preuves et limites.

## 1.7.10 — compatibilité Thunderbird 157

- étend la compatibilité déclarée de Thunderbird `153.0` à `157.*` ;
- déplace le smoke runtime automatisé sur le binaire officiel Thunderbird 157.0.1 avec vérification SHA-256 ;
- conserve le runtime métier, le chargeur Experiment borné, `PinCompatibility`, les permissions, schémas, stockage local-first et l’état lu/non-lu inchangés ;
- n’ajoute aucune dépendance runtime, connexion réseau, télémétrie, publicité, CDN ou code distant.

## 1.7.9 — compatibilité Thunderbird 156

- étend la compatibilité déclarée de Thunderbird `153.0` à `156.*` ;
- déplace le smoke runtime automatisé sur le binaire officiel Thunderbird 156.0 avec vérification SHA-256 ;
- conserve le chargeur Experiment borné introduit pour Thunderbird 155, `PinCompatibility`, les permissions, schémas, stockage local-first et l’état lu/non-lu inchangés ;
- n’ajoute aucune dépendance runtime, connexion réseau, télémétrie, publicité, CDN ou code distant.

## 1.7.8 — maintenance de publication

- republie l’état Git final synchronisé après 1.7.7 sous un nouveau numéro de version ;
- conserve strictement le runtime Thunderbird 155 de 1.7.7 : chargeur Experiment borné, `PinCompatibility`, permissions, schémas, stockage et politique local-first inchangés ;
- met à jour les métadonnées et documents de release/reviewer pour correspondre à l’état final du dépôt ;
- n’ajoute aucune fonction, permission, migration, dépendance runtime, connexion réseau, télémétrie, publicité, CDN ou code distant.

## 1.7.7 — compatibilité Thunderbird 155

- étend la compatibilité déclarée à Thunderbird `155.*` après smoke réel sur le binaire officiel 155.0 ;
- adapte le chargeur de modules locaux de l’Experiment au durcissement Thunderbird 155 : `loadSubScriptWithOptions` avec `allowUnsafeURL: true` uniquement pour les chemins fixes de `MODULE_PATHS` sous la racine de l’extension ;
- conserve l’ID public, les permissions, `PinCompatibility`, les schémas, le stockage local-first, l’état lu/non-lu et l’absence de réseau runtime inchangés ;
- actualise le smoke runtime pour cibler Thunderbird 155.0 et ajoute des gardes anti-régression sur le chargeur privilégié borné.

## 1.7.6 — chargement des épingles au démarrage

- initialise automatiquement les onglets mail existants via `runtime.onStartup` lors d’un démarrage complet de Thunderbird ;
- restaure l’affichage des mails épinglés persistés sans exiger l’ouverture préalable du Dashboard ou une autre interaction utilisateur ;
- retire du banc Thunderbird l’activation artificielle d’onglet qui masquait le défaut de cold start ;
- conserve l’initialisation idempotente afin d’éviter les panneaux, boutons, listeners ou injections en double ;
- conserve Thunderbird `153.0` à `154.*`, les permissions, `PinCompatibility`, les schémas, le stockage local-first et l’absence de réseau runtime inchangés.

## 1.7.5 — conformité du nom Add-ons for Thunderbird

- raccourcit le nom localisé de l’extension à `MailPin — Email Follow-up & Productivity` afin de respecter la limite ATN de 50 caractères ;
- conserve l’identifiant public `ussmarines.mailpin@addons.thunderbird.net` et la compatibilité Thunderbird `153.0` à `154.*` ;
- ne modifie aucune logique métier, API Experiment, frontière `PinCompatibility`, permission, schéma, stockage, dépendance runtime, connexion réseau, télémétrie, publicité, CDN ou code distant.

## 1.7.4 — compatibilité Thunderbird 154

- étend la compatibilité déclarée de Thunderbird `153.0` jusqu’à `154.*` afin de rétablir l’installation sur Thunderbird 154 ;
- déplace le smoke runtime automatisé sur le binaire officiel Thunderbird 154.0, téléchargé et vérifié par SHA-256 ;
- valide sur Thunderbird 154 le démarrage de l’Experiment/background MV3, l’injection unique du panneau, l’ouverture unique du Dashboard, le nettoyage après désinstallation et la réinstallation propre ;
- conserve `PinCompatibility`, la logique métier, les schémas, le stockage et l’identité inchangés ;
- n’ajoute aucune permission, dépendance runtime, connexion réseau, télémétrie, publicité, CDN ou code distant.

## 1.7.3 — consolidation UI en dur et contraste

- supprime la couche runtime `interaction-stability.css` et son chargement dynamique depuis `theme.js` ;
- consolide les corrections de stabilité directement dans `extension/styles/workspace.css`, source de vérité Organic Workspace ;
- augmente l’espacement structurel entre les groupes de réglages, notamment Agenda, Règles et Centre de santé ;
- restaure un contraste sémantique lisible du bouton **Annuler** dans la barre de sauvegarde en thème sombre comme clair ;
- conserve les correctifs 1.7.2 sur les statistiques Dashboard, navigation des Paramètres, notifications, cartes Agenda et raccourcis ;
- ajoute des contrats de non-régression interdisant le retour d’une feuille CSS corrective empilée ;
- ne modifie aucune permission, migration, schéma, logique métier, dépendance runtime, connexion réseau, télémétrie ou identité.

## 1.7.2 — stabilité de navigation et corrections d’interface

- stabilise « Plus de statistiques » et la navigation Options ;
- maintient Enregistrer/Annuler et les notifications dans le viewport ;
- améliore espacements, cartes Agenda et raccourcis ;
- conserve les frontières Thunderbird, permissions, stockage et politique local-first inchangés.

## 1.7.1 — durcissement pré-publication et cohérence des métadonnées

- corrige la dérive des métadonnées post-release ;
- renforce les gardes de version et de source reviewer hors Git ;
- conserve la logique métier, les permissions, les schémas et le réseau inchangés.

## Historique antérieur

Les détails complets des versions 1.7.0 et antérieures restent conservés dans l’historique Git et les releases GitHub. Les documents actifs se concentrent sur les versions encore pertinentes pour les validations courantes.
