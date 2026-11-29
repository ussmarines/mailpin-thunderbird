# Instructions de build pour les reviewers — MailPin 1.7.14

La source 1.7.14 est une candidate ; la release GitHub **1.7.13** est publiée. Aucun artefact 1.7.14 n'est publié à ce stade.

Python 3.11+, Node.js 20+, npm 10+. Aucune dépendance tierce à installer. Depuis le checkout MailPin 1.7.14 ou l'archive reviewer extraite sans `.git` :

```bash
npm run ci
```

Livrables candidats : `dist/MailPin_v1.7.14.xpi`, `dist/MailPin_GitHub_Repository_v1.7.14.zip`, `dist/SHA256SUMS.txt`.

Le XPI contient les sources lisibles de `extension/`. Le build depuis l'archive sans Git utilise `.mailpin-source-files.json`. Gates QA, smoke Thunderbird 161.0, CodeQL et publication en attente. Voir `../VALIDATION_REPORT_1.7.14.md`.
