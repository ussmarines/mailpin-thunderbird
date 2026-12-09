# Instructions de build pour les reviewers — MailPin 1.7.15

La source 1.7.15 est candidate non publiée ; la release GitHub **1.7.14** est publiée sur le commit `9f9f2976c2c2c394aaf37f499983485246fb2083`.

Python 3.11+, Node.js 20+, npm 10+. Aucune dépendance tierce à installer. Depuis le checkout MailPin 1.7.15 ou l'archive reviewer extraite sans `.git` :

```bash
npm run ci
```

Livrables candidats : `dist/MailPin_v1.7.15.xpi`, `dist/MailPin_GitHub_Repository_v1.7.15.zip`, `dist/SHA256SUMS.txt`.

Le XPI contient les sources lisibles de `extension/`. Le build depuis l’archive sans Git utilise `.mailpin-source-files.json`. Gates QA, smoke Thunderbird 162.0, CodeQL et publication en attente. Voir `../VALIDATION_REPORT_1.7.15.md` ; reproductibilité binaire inter-OS non démontrée.
