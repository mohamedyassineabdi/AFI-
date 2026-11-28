# Phase 8 — suivi et maintenance de la démonstration locale

Ce dispositif concerne la copie locale non officielle. Il ne surveille pas le site de l'AFI ni une infrastructure de production, et ne crée ni tâche planifiée ni alerte automatique.

## Contrôle de santé

Démarrer la refonte avec `START_WINDOWS.bat`, puis exécuter depuis la racine :

```powershell
py -3.12 tools/check_local_health.py
py -3.12 tools/check_local_health.py --json
```

Le contrôle lit la page d'accueil, les réponses de `/api/zones` et `/api/terrains?page=1`, puis vérifie les identifiants et références dans les fichiers locaux `gis/data/zones.json` et `plots.json`. `--port 8002` peut être remplacé par un autre port local. Il ne fait aucune modification ni requête vers le site officiel. Code de sortie 0 : contrôles passés ; 1 : erreur. Une erreur de paramètres est signalée séparément par le programme.

Le résultat ne teste pas tous les parcours, les géométries, la disponibilité des autres serveurs, la justesse métier, ni la fraîcheur réelle des données. Une date métier absente reste inconnue, même si le contrôle est vert. Les comptes sont ceux de l'instantané et peuvent évoluer.

## Routine proposée

| Moment | Action | Résultat à conserver |
| --- | --- | --- |
| Avant une démonstration | Démarrer les trois serveurs et lancer le contrôle de santé ; ouvrir accueil, recherche, carte et fiche. Vérifier aussi une page institutionnelle liée sur le port 8000. | Date, résultat et anomalies constatées. |
| Après une modification | Exécuter `py -3.12 -m unittest tests.test_maintenance tests.test_redesign_catalog -v`, `node tests/test_redesign_translations.cjs` et, serveur 8002 démarré, `node tests/test_redesign_browser.cjs`. Pour le GIS historique, lancer `node tests/test_gis_security.js`. | Commandes, résultats et version des fichiers. |
| À une cadence décidée par le responsable | Lancer `py -3.12 tools/audit_dependencies.py` et examiner les avis et licences. Un échec réseau signifie contrôle indisponible, pas absence de vulnérabilité. | Date, périmètre exact et décisions de mise à jour. |
| Après changement de données autorisé | Contrôler les fichiers et les résultats, comparer les totaux et références, puis faire valider la provenance et la fraîcheur métier. | Source, date de capture, responsable et validation. |

L'audit des dépendances envoie à OSV les noms et versions explicitement listés ; il ne constitue pas une nomenclature complète ni une revue des licences. Les mises à jour doivent être testées avant utilisation.

## Incidents fréquents

| Symptôme | Vérifications et action |
| --- | --- |
| Site inaccessible | Vérifier que le serveur de refonte tourne et que le port 8002 n'est pas déjà utilisé. Relancer localement si nécessaire, puis répéter le contrôle. |
| Page institutionnelle inaccessible | Vérifier le serveur sur 8000 et le manifeste de capture ; une ressource absente n'est pas une preuve que le site officiel est indisponible. |
| Carte indisponible ou incomplète | Vérifier le serveur, la console navigateur, le chargement local de Leaflet et les ressources cartographiques capturées. Les tuiles manquantes sont attendues dans cette copie partielle. |
| Contrôle de données en échec | Conserver le message et une copie des fichiers concernés ; examiner JSON, identifiants et références. Ne pas inventer de données pour rétablir un résultat vert. |
| Statut ou prix contesté | Considérer l'instantané non officiel ; demander la confirmation au responsable métier par les canaux convenus. |
| Avis de sécurité | Identifier la version et le composant réellement utilisés, évaluer l'exposition, préparer une mise à jour et relancer les tests. |

Pour chaque incident, noter date, symptôme, périmètre, étapes de reproduction, impact, responsable, mesures et résultat. Éviter de conserver des secrets ou données personnelles dans les journaux. Aucun contact d'astreinte ni délai de rétablissement n'est établi dans ce dépôt.

## Sauvegarde et restauration

Avant modification, le responsable peut conserver une copie du projet et des données autorisées dans un emplacement protégé, avec date et inventaire. Vérifier les droits de conservation des captures et éviter d'y inclure des secrets. Tester la restauration dans un dossier isolé : démarrer les services depuis cette copie, exécuter les contrôles ci-dessus et vérifier les parcours. Ce dépôt ne configure aucune sauvegarde automatique ; fréquence, chiffrement, rétention et objectifs de reprise restent à définir pour l'environnement cible.

## Passage à une exploitation officielle

Une surveillance de production exige notamment propriétaire et contacts, supervision et alertes, indicateurs de disponibilité et de fraîcheur, droits sur les données, sauvegardes restaurées, processus de mise à jour et procédure de retour arrière testée. Les décisions et accès appartiennent à l'AFI. Voir le [dossier de préparation à l'exploitation](dossier-preparation-exploitation.md) et le [bilan de phase 7](../audit/04-validation-phase7.md).
