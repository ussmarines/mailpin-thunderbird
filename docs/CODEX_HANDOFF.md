# Passage de relais — MailPin 1.7.14 publiée

- branche : `main` ; version source : **1.7.14** ; dernière release publique : **1.7.14** ;
- tag/release : `v1.7.14` → `9f9f2976c2c2c394aaf37f499983485246fb2083` ; Thunderbird `153.0` à `161.*` ;
- PR #96 `e7f99537420cb370aecb33e23eaed6b3451326d0` : QA `46266379446`, smoke `46266379481`, CodeQL `46266377960` PASS. Cible `9f9f2976c2c2c394aaf37f499983485246fb2083` : QA `46266509645`, smoke réel Thunderbird 161.0 `46266510385`, CodeQL `46266509603` PASS ; release `46266639154` PASS.
- XPI public `MailPin_v1.7.14.xpi` SHA-256 `4570bfa819330289ecaec08398feda1917059b658c7d3ad40a8f4c49c2b17fe0` ; archive source et checksums publics ; digests identiques aux builds QA, smoke et publisher ;
- aucun changement du runtime, de l'identité, des permissions ni du stockage ;
- limites : aucun téléchargement indépendant des assets, ni recette IMAP/Gmail/CalDAV/macOS, ni runtime Windows interactif ou cold start complet sur 161. ATN indépendante.

Preuves : `../VALIDATION_REPORT_1.7.14.md`, `AI_VALIDATION_STATE.json`. Toute future correction part de l'état Git actuel. Les mises à jour documentaires post-release ne modifient pas le tag ou les assets figés.
