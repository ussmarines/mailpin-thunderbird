# Revue différentielle de sécurité — MailPin 1.7.14

**PASS sur le périmètre différentiel vérifié.** Le diff de la release modifie seulement la version, la borne Thunderbird `160.*` → `161.*`, le workflow de smoke, ses gardes et les documents. Aucun changement de permissions, CSP, runtime métier, identité, Experiment, `PinCompatibility`, schémas, SQLite ou réseau.

- Identité : `ussmarines.mailpin@addons.thunderbird.net`.
- QA Linux/Windows et garde sécurité PASS ; CodeQL actions, Python, JavaScript/TypeScript PASS sur PR et cible exacte.
- Smoke réel Thunderbird 161.0 : checksum officiel Thunderbird et geckodriver vérifiés ; PASS sur PR et cible exacte.
- XPI publié SHA-256 `4570bfa819330289ecaec08398feda1917059b658c7d3ad40a8f4c49c2b17fe0`, identique aux builds QA, smoke et publisher ; source et SHA256SUMS cohérents.
- Aucun Codex Security ni scan global supplémentaire ; pas de téléchargement indépendant des assets.

PR #96 `e7f99537420cb370aecb33e23eaed6b3451326d0` : QA `46266379446`, smoke `46266379481`, CodeQL `46266377960` PASS. Cible `9f9f2976c2c2c394aaf37f499983485246fb2083` : QA `46266509645`, smoke réel Thunderbird 161.0 `46266510385`, CodeQL `46266509603` PASS ; release `46266639154` PASS. Voir `VALIDATION_REPORT_1.7.14.md`. La revue ATN reste distincte.
