# Rapports de MailPin

Pour chaque version, mettre à jour sur la branche de préparation les deux documents suivants en indiquant la version source dans leur titre.

- [Audit de sécurité](SECURITY_AUDIT.md)
- [Rapport de validation](VALIDATION_REPORT.md)

Après publication, compléter les preuves dans ces mêmes fichiers. La CI vérifie leur version et refuse les anciens noms numérotés. La publication GitHub exécute cette vérification avec `npm run ci` avant de produire les archives.

## Retrouver les preuves antérieures

Pour retrouver les fichiers publiés, ouvrir le [tag de la version](https://github.com/ussmarines/mailpin-thunderbird/tags). Des vérifications peuvent avoir été ajoutées après la création du tag. Pour ces compléments, consulter l’historique Git du rapport.

Le [dernier état avant le regroupement](https://github.com/ussmarines/mailpin-thunderbird/tree/168608abf6516271f7440975970a2ba3a55723a3) conserve aussi les anciens rapports à la racine, les [dossiers de la version 1.7.5](https://github.com/ussmarines/mailpin-thunderbird/tree/168608abf6516271f7440975970a2ba3a55723a3/docs/reports), les [archives documentaires](https://github.com/ussmarines/mailpin-thunderbird/tree/168608abf6516271f7440975970a2ba3a55723a3/docs/archive) et l’[audit fonctionnel MailPerch](https://github.com/ussmarines/mailpin-thunderbird/blob/168608abf6516271f7440975970a2ba3a55723a3/docs/FUNCTIONAL_AUDIT_3.2.8.md).

## Nettoyage des builds

Le workflow de publication et la vérification Linux de chaque PR et de chaque envoi sur `main` lancent `npm run ci`. La dernière étape, `npm run build`, applique aussi la rotation en local dans le dépôt où la commande s’exécute. Un simple `git pull` ne supprime aucun fichier local.

- La liste de fichiers de l’archive source et son manifeste de reconstruction excluent les anciens rapports numérotés, les caches Python et les journaux de CI.
- Après un build complet, `dist/.mailpin-builds.json` mémorise les empreintes des paires XPI et ZIP générées. Cette liste locale est ignorée par Git.
- La rotation conserve la version construite, la précédente et la dernière version publique déclarée si elle est différente. Un build plus ancien conserve les versions plus récentes.
- Seules les paires plus anciennes, complètes, ignorées par Git et dont les deux empreintes concordent peuvent être supprimées. Les fichiers non recensés, les liens, les versions modifiées et les publications GitHub restent en place. Sans historique valide, aucune ancienne archive n’est supprimée.
- Comme avant, reconstruire la même version réécrit ses deux sorties et `SHA256SUMS.txt`. Conserver les sauvegardes personnelles hors de `dist/`.
