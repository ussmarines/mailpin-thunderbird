# Instructions de build pour les reviewers — MailPin 1.7.15

La source 1.7.15 est publiée ; la release GitHub **1.7.15** est publiée sur le commit `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf`.

Python 3.11+, Node.js 20+, npm 10+. Aucune dépendance tierce à installer. Depuis le checkout MailPin 1.7.15 ou l'archive reviewer extraite sans `.git` :

```bash
npm run ci
```

Livrables publics : `dist/MailPin_v1.7.15.xpi`, `dist/MailPin_GitHub_Repository_v1.7.15.zip`, `dist/SHA256SUMS.txt`.

Le XPI contient les sources lisibles de `extension/`. Le build depuis l'archive sans Git utilise `.mailpin-source-files.json`. PR #98 `cca02007f022537a0ee31f0fe7d44d47b12d2bb6` : QA `48366436938`, smoke `48366436727`, CodeQL `48366430028` PASS. Cible `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` : QA `48366706657`, smoke réel Thunderbird 162.0 `48366706475`, CodeQL `48366707180` PASS ; release `48366968912` PASS. Vérifier les empreintes publiques dans `../VALIDATION_REPORT_1.7.15.md` ; reproductibilité binaire inter-OS non démontrée.
