# Rapport de validation — candidate MailPin 1.7.14 / Thunderbird 161.0

**NON PUBLIÉE — gates en attente.**

Base `44b884ff1b1c10e693d3c1ad699e89840908862e` (`main`). Diff limité à la version, la compatibilité déclarée `153.0`–`161.*`, la cible du smoke, ses gardes et les documents. Runtime métier inchangé.

| Gate | Statut |
|---|---|
| QA Linux/Windows | En attente |
| Smoke réel Thunderbird 161.0 Linux | En attente |
| CodeQL | En attente |
| Contrôles sur cible intégrée | En attente |
| Release GitHub, XPI, source reviewer, SHA256SUMS | En attente |

Le smoke vérifie le démarrage, le panneau unique, les actions pin/unpin et invariants natifs, Dashboard et nettoyage sur profil local synthétique. Il ne couvre pas l'ensemble des fournisseurs, macOS, Windows graphique ni la persistance cold start complète. ATN indépendante. Aucun résultat non exécuté n'est revendiqué.
