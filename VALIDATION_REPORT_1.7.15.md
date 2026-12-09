# Rapport de validation — MailPin 1.7.15

Candidate non publiée, base `0295d7841f4ccd566b46844fae4de1f217f5cd49`. Thunderbird 162.0 est sorti le 8 décembre 2026 ; borne manifest `162.*`, minimum `153.0` inchangé. Runtime métier, permissions, identité, schémas et stockage inchangés.

## Gates

- QA Linux/Windows (contrôles, tests, build) sur candidate et cible intégrée : en attente.
- Smoke réel Thunderbird 162.0 Linux avec binaire officiel et geckodriver vérifiés SHA-256 : en attente. Installation, démarrage, panneau/toggle uniques, pin/unpin et flags/compteurs, Dashboard, nettoyage et réinstallation.
- CodeQL sur candidate et cible intégrée : en attente.
- Release GitHub et trois assets XPI/source/SHA256SUMS, tag exact et digests comparés aux builds validés : en attente.

Preuve précédente : `VALIDATION_REPORT_1.7.14.md` (Thunderbird 161.0 seulement). Fournisseurs distants, macOS, Windows interactif, cold start complet et identité binaire inter-OS non vérifiés pour cette maintenance.
