# MailPin 1.8.0 — revue des changements

Le manifeste diffère de la version 1.7.15 uniquement par le numéro de version. L’identité et la permission `menus` sont conservées. Aucune bibliothèque tierce n’est ajoutée au paquet.

L’Experiment reste privilégié. Les appels du tableau de bord passent par 44 méthodes, dont `performReferenceAction` pour les relances et les modèles. Le contrat vérifie les consommateurs, les types et les bornes des clés. Les pages de réglages et du tableau de bord partagent le formatage des noms d’erreurs sans importer les modules privilégiés.

Les résultats des contrôles automatisés figurent dans [le rapport](VALIDATION_REPORT_1.8.0.md). Cette revue ciblée ne constitue pas un audit indépendant de Thunderbird ou des fournisseurs distants.
