# Revue différentielle de sécurité — MailPin 1.7.15

**Candidate — validation en attente.** Le diff préparé ne modifie que la version, la borne Thunderbird `161.*` → `162.*`, la cible du smoke et ses gardes, ainsi que la documentation. Aucun changement de permissions, CSP, runtime métier, identité, Experiment, `PinCompatibility`, schémas, SQLite ou réseau.

- QA et CodeQL sur SHA exact : en attente.
- Smoke réel sur binaire officiel Thunderbird 162.0 avec contrôle SHA-256 : en attente.
- Aucun Codex Security ni scan global supplémentaire.
- Preuve précédente : `SECURITY_AUDIT_1.7.14.md`, non transposable au runtime 162.0.
