# Limites connues — MailPin

## Source 1.7.15 / release publique 1.7.15

MailPin 1.7.15 déclare Thunderbird 153.0 à 162.*. PR #98 `cca02007f022537a0ee31f0fe7d44d47b12d2bb6` : QA `48366436938`, smoke `48366436727`, CodeQL `48366430028` PASS. Cible `7c0b2a4091bde1c8a59a1fa523730768a8ef9acf` : QA `48366706657`, smoke réel Thunderbird 162.0 `48366706475`, CodeQL `48366707180` PASS ; release `48366968912` PASS. Le smoke Linux prouve démarrage, panneau unique, toggle Quick Filter, épinglage sans mutation des flags/compteurs, Dashboard, nettoyage et réinstallation.

Fournisseurs réseau, calendriers distants, macOS, Windows interactif, accessibilité assistée, persistance par cold start complet et identité binaire inter-OS ne sont pas revalidés spécifiquement pour Thunderbird 162. La revue Add-ons for Thunderbird (ATN) reste distincte. Voir `../VALIDATION_REPORT_1.7.15.md`.
