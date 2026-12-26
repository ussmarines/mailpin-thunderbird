# Instructions de build pour les reviewers — MailPin 1.8.0

La source 1.8.0 est candidate. La release GitHub **1.7.15** est publiée.

Python 3.11+, Node.js 20+, npm 10+. Aucune dépendance tierce à installer. Depuis le checkout MailPin 1.8.0 ou l'archive reviewer extraite sans `.git` :

```bash
npm run ci
```

Livrables attendus : `dist/MailPin_v1.8.0.xpi`, `dist/MailPin_GitHub_Repository_v1.8.0.zip`, `dist/SHA256SUMS.txt`.

Le XPI contient les sources lisibles de `extension/`. Le build depuis l'archive sans Git utilise `.mailpin-source-files.json`. Voir `../VALIDATION_REPORT_1.8.0.md`.
