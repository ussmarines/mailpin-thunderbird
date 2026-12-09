# Passage de relais — MailPin 1.7.15 publiée

- branche : `main` ; version source : **1.7.15** ; dernière release publique : **1.7.15** ;
- tag/release : `v1.7.15` → `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` ; Thunderbird `153.0` à `162.*` ;
- PR #98 `cca02007f022537a0ee31f0fe7d44d47b12d2bb6` : QA `48366436938`, smoke `48366436727`, CodeQL `48366430028` PASS. Cible `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` : QA `48366706657`, smoke réel Thunderbird 162.0 `48366706475`, CodeQL `48366707180` PASS ; release `48366968912` PASS.
- XPI public `MailPin_v1.7.15.xpi` SHA-256 `d5a170b4049dd8c889a74e8abd23a83dacd0003134a8a8a74348ea4c21159837` ; archive source et checksums publics ; digests identiques aux builds QA, smoke et publisher ;
- aucun changement du runtime, de l'identité, des permissions ni du stockage ;
- limites : aucun téléchargement indépendant des assets, ni recette IMAP/Gmail/CalDAV/macOS, ni runtime Windows interactif ou cold start complet sur 162. ATN indépendante.

Preuves : `../VALIDATION_REPORT_1.7.15.md`, `AI_VALIDATION_STATE.json`. Toute future correction part de l'état Git actuel. Les mises à jour documentaires post-release ne modifient pas le tag ou les assets figés.
