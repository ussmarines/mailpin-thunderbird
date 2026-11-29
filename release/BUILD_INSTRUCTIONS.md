# Instructions de build pour les reviewers — MailPin 1.7.14

La source 1.7.14 est publiée ; la release GitHub **1.7.14** est publiée sur le commit `9f9f2976c2c2c394aaf37f499983485246fb2083`.

Python 3.11+, Node.js 20+, npm 10+. Aucune dépendance tierce à installer. Depuis le checkout MailPin 1.7.14 ou l'archive reviewer extraite sans `.git` :

```bash
npm run ci
```

Livrables publics : `dist/MailPin_v1.7.14.xpi`, `dist/MailPin_GitHub_Repository_v1.7.14.zip`, `dist/SHA256SUMS.txt`.

Le XPI contient les sources lisibles de `extension/`. Le build depuis l'archive sans Git utilise `.mailpin-source-files.json`. PR #96 `e7f99537420cb370aecb33e23eaed6b3451326d0` : QA `46266379446`, smoke `46266379481`, CodeQL `46266377960` PASS. Cible `9f9f2976c2c2c394aaf37f499983485246fb2083` : QA `46266509645`, smoke réel Thunderbird 161.0 `46266510385`, CodeQL `46266509603` PASS ; release `46266639154` PASS. Vérifier les empreintes publiques dans `../VALIDATION_REPORT_1.7.14.md` ; reproductibilité binaire inter-OS non démontrée.
