# Rapport de validation — MailPin 1.7.15

**PASS — release GitHub publique** le 9 décembre 2026 à 17:53:09 UTC. Base `0295d7841f4ccd566b46844fae4de1f217f5cd49`. Candidat `cca02007f022537a0ee31f0fe7d44d47b12d2bb6`, cible publiée `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` (même arbre Git). Thunderbird 162.0 est sorti le 8 décembre 2026 ; borne manifest `162.*`, minimum `153.0` inchangé. Runtime métier, permissions, identité, schémas et stockage inchangés.

## Gates

| Contrôle | PR #98 | Cible publiée |
| --- | --- | --- |
| QA Linux/Windows | [48366436938](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/48366436938) PASS | [48366706657](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/48366706657) PASS |
| Smoke réel Thunderbird 162.0 Linux | [48366436727](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/48366436727) PASS | [48366706475](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/48366706475) PASS |
| CodeQL | [48366430028](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/48366430028) PASS | [48366707180](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/48366707180) PASS |
| Publication | — | [48366968912](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/48366968912) PASS |

Smoke sur binaire officiel et geckodriver vérifiés SHA-256 : installation, démarrage, panneau/toggle uniques, pin/unpin et raccourcis sans modification des flags/compteurs natifs, Dashboard, nettoyage et réinstallation.

## Artefacts

Tag `v1.7.15` vérifié sur le commit publié ; release ni draft ni prerelease. Digests GitHub des XPI et source identiques aux logs de builds QA, smoke et publisher. Digest SHA256SUMS identique au contenu reconstruit localement à partir des deux empreintes.

| Fichier | SHA-256 |
| --- | --- |
| MailPin_v1.7.15.xpi | `d5a170b4049dd8c889a74e8abd23a83dacd0003134a8a8a74348ea4c21159837` |
| MailPin_GitHub_Repository_v1.7.15.zip | `19c41dd93f088c1aa04500488004b19906e16989e6702ee8300210962d912492` |
| SHA256SUMS.txt | `f43937b13311797ff045f212769ceb0ee86b27b70c78b3dc4910b39d8459b016` |

## Limites

Pas de téléchargement indépendant des assets ni de test manuel local, macOS, Windows interactif, IMAP/Gmail/CalDAV réels, persistance par cold start complet, identité binaire inter-OS ou approbation ATN. Les preuves de 1.7.14 restent historiques. Les documents post-release ne modifient pas le tag ni les assets.
