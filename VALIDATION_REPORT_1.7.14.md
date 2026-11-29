# Rapport de validation — MailPin 1.7.14 / Thunderbird 161.0

**PASS — [release GitHub v1.7.14](https://github.com/ussmarines/mailpin-thunderbird/releases/tag/v1.7.14) publiée le 29 novembre 2026 à 13:17:40 UTC**, cible exacte `9f9f2976c2c2c394aaf37f499983485246fb2083`. Tag vérifié sur ce commit.

## Gates

| Contrôle | Candidate PR #96 `e7f99537420cb370aecb33e23eaed6b3451326d0` | Cible publiée `9f9f2976c2c2c394aaf37f499983485246fb2083` |
|---|---|---|
| QA Linux/Windows + garde sécurité | [46266379446](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/46266379446) PASS | [46266509645](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/46266509645) PASS |
| Smoke réel Thunderbird 161.0 Linux | [46266379481](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/46266379481) PASS | [46266510385](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/46266510385) PASS |
| CodeQL actions/Python/JS-TS | [46266377960](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/46266377960) PASS | [46266509603](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/46266509603) PASS |
| Publication | — | [46266639154](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/46266639154) PASS |

Le diff publié est limité à la version, au manifeste (minimum 153.0, maximum 161.*), à la cible du smoke, ses gardes et les documents. Le smoke utilise Thunderbird 161.0 officiel et geckodriver 0.37.1, avec téléchargements vérifiés SHA-256. Logs de la cible : `Real Thunderbird runtime smoke: OK`, `status=passed`, panneau et toggle uniques, pin/unpin sans mutation des flags/compteurs, Dashboard unique, nettoyage et réinstallation. Le squash a conservé exactement l'arbre candidat.

## Artefacts publics

| Fichier | Octets | SHA-256 |
|---|---:|---|
| `MailPin_v1.7.14.xpi` | 254694 | `4570bfa819330289ecaec08398feda1917059b658c7d3ad40a8f4c49c2b17fe0` |
| `MailPin_GitHub_Repository_v1.7.14.zip` | 728950 | `52813b8406a0b2775aa186071666795532f4b03e2f1f051cf56fd3035ef74b65` |
| `SHA256SUMS.txt` | 190 | `06ea6ee4beec66b14bc3efc85f0a3ef5c8348944bf888c7135f696b442c35ad6` |

Les digests GitHub de XPI et source concordent avec ceux imprimés par les builds QA de la candidate et de la cible, le smoke cible et le publisher. SHA-256 du contenu attendu de SHA256SUMS reconstruit indépendamment : concordant. Aucun téléchargement indépendant des trois assets ; pas d'affirmation de vérification de leurs octets hors GitHub. L'archive source et le tag restent figés ; la documentation de preuves est synchronisée après publication.

## Limites

Windows : contrôles de source et modèles, pas de recette graphique Thunderbird 161. macOS, profils/fournisseurs réseau réels, CalDAV, accessibilité assistée, cold start complet et identité binaire inter-OS non revalidés ici. Soumission et approbation ATN indépendantes. Aucune nouvelle permission, dépendance runtime, migration, connexion réseau ou modification du runtime métier.
