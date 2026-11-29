# Limites connues — MailPin

## Source 1.7.14 / release publique 1.7.14

MailPin 1.7.14 déclare Thunderbird 153.0 à 161.*. PR #96 `e7f99537420cb370aecb33e23eaed6b3451326d0` : QA `46266379446`, smoke `46266379481`, CodeQL `46266377960` PASS. Cible `9f9f2976c2c2c394aaf37f499983485246fb2083` : QA `46266509645`, smoke réel Thunderbird 161.0 `46266510385`, CodeQL `46266509603` PASS ; release `46266639154` PASS. Le smoke Linux prouve démarrage, panneau unique, toggle Quick Filter, épinglage sans mutation des flags/compteurs, Dashboard, nettoyage et réinstallation.

Fournisseurs réseau, calendriers distants, macOS, Windows interactif, accessibilité assistée, persistance par cold start complet et identité binaire inter-OS ne sont pas revalidés spécifiquement pour Thunderbird 161. La revue Add-ons for Thunderbird (ATN) reste distincte. Voir `../VALIDATION_REPORT_1.7.14.md`.
