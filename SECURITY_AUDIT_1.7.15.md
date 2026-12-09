# Revue différentielle de sécurité — MailPin 1.7.15

**PASS — périmètre différentiel de la release GitHub.** Le diff préparé ne modifie que la version, la borne Thunderbird `161.*` → `162.*`, la cible du smoke et ses gardes, ainsi que la documentation. Aucun changement de permissions, CSP, runtime métier, identité, Experiment, `PinCompatibility`, schémas, SQLite ou réseau.

- PR #98 : QA `48366436938`, smoke `48366436727`, CodeQL `48366430028` PASS ; cible publiée `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` : QA `48366706657`, smoke réel Thunderbird 162.0 Linux `48366706475`, CodeQL `48366707180`, release `48366968912` PASS.
- Smoke sur Thunderbird officiel et geckodriver avec vérification SHA-256 ; flags et compteurs natifs inchangés lors de l’épinglage.
- Tag et digests des artefacts vérifiés via GitHub ; aucune réinstallation locale indépendante ni recette fournisseur réelle.
- Aucun Codex Security ni scan global supplémentaire. Revue ATN indépendante.

Voir `VALIDATION_REPORT_1.7.15.md`.
