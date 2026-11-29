# Passage de relais — candidate MailPin 1.7.14 / Thunderbird 161

- branche : `fix/thunderbird-161-v1.7.14` ; version source : **1.7.14** ; dernière release publique : **1.7.13** ;
- base GitHub vérifiée : `main` `44b884ff1b1c10e693d3c1ad699e89840908862e` ;
- release publique `v1.7.13` → `9bc7a0ef2c28fc2547420ea4d1e6172d50e7cf0d` ;
- candidate Thunderbird 153.0 à 161.* ; runtime 161.0 non démontré ;
- manifeste, workflow de smoke, gardes de version et documentation uniquement ; identité, permissions, runtime, stockage inchangés ;
- gates : QA Linux/Windows, smoke réel Thunderbird 161.0, CodeQL sur candidate puis cible finale, publication et artefacts. Aucune preuve de succès de ces gates pour 1.7.14 à ce stade.

Voir `../VALIDATION_REPORT_1.7.14.md` et `AI_VALIDATION_STATE.json` (preuves historiques, non transposables au runtime 161).
