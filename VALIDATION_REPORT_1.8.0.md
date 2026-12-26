# MailPin 1.8.0 — validation

La version cible Thunderbird 153.0 à 162.* avec des profils jetables et des données synthétiques. Les preuves locales sont associées aux modifications dans `docs/AI_VALIDATION_STATE.json`. Les contrôles GitHub sont à consulter sur le commit testé.

Le parcours comprend la suite de construction, les contrats de l’Experiment, les scénarios Chrome, le démarrage Thunderbird, les cinq configurations de comptes, les volumes 50, 100, 500, 1 000 et 2 000 ainsi que 100 épingles en exécution isolée.

Les fournisseurs réels, la recette macOS, les technologies d’assistance et la soumission ATN restent hors périmètre.

## [Publication GitHub](https://github.com/ussmarines/mailpin-thunderbird/releases/tag/v1.8.0)

Commit `c29beef880b01cc7bbcbd3075837f68660f4193c`. Les contrôles suivants ont réussi.

- [Release](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/51967403191)
- [Thunderbird runtime smoke](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/51967200854)
- [QA](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/51967200864)
- [Push on main](https://github.com/ussmarines/mailpin-thunderbird/actions/runs/51967200485)

Les trois fichiers ont été téléchargés et comparés aux empreintes GitHub. Les deux archives correspondent au build local du tag. Le fichier de contrôle a été vérifié ligne par ligne.

| Fichier | SHA-256 |
|---|---|
| `MailPin_GitHub_Repository_v1.8.0.zip` | `26fc29737bd0b522416c144db0cbf2b2224950c664d09dae3582db12b3a28a4e` |
| `MailPin_v1.8.0.xpi` | `cb146e1a30f332f5a85a5b6b7181db1fbefe3e1e6ca4d33f2681a1c85209be35` |
| `SHA256SUMS.txt` | `607a0c3d39a85ed397db24973d4b75f4d1122823524e5109dd415c62ba62f261` |
