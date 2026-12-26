# Instructions de build pour les reviewers — MailPin 1.8.0

La release GitHub **1.8.0** est publiée sur le commit `c29beef880b01cc7bbcbd3075837f68660f4193c`. Utiliser le tag `v1.8.0` pour reproduire les fichiers publiés.

Python 3.11+, Node.js 20+, npm 10+. Aucune dépendance tierce à installer. Depuis le checkout MailPin 1.8.0 ou l'archive reviewer extraite sans `.git` :

```bash
npm run ci
```

Livrables publiés : `dist/MailPin_v1.8.0.xpi`, `dist/MailPin_GitHub_Repository_v1.8.0.zip`, `dist/SHA256SUMS.txt`.

Le XPI contient les sources lisibles de `extension/`. Le build depuis l'archive sans Git utilise `.mailpin-source-files.json`. Voir `../docs/reports/VALIDATION_REPORT.md`.

Le [nettoyage automatique](../docs/reports/README.md) intervient après la construction complète dans un dépôt Git. La reconstruction hors Git depuis une archive ne lance aucune rotation.
