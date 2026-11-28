# Phase 7 — validation de la démonstration locale

Validation réalisée le 27 novembre 2026 sur la refonte locale, sans intervention sur le site officiel. La démonstration utilise un instantané et ne transmet pas de demandes à l'AFI.

## Résultats

| Domaine | Vérification | Résultat et portée |
| --- | --- | --- |
| Catalogue et API | `py -3.12 -m unittest tests.test_redesign_catalog -v` | 5 tests réussis : données, recherche, filtres, pagination, erreurs et lecture seule. Les tentatives de traversée de répertoire testées renvoient 404 et POST renvoie 405. |
| Parcours | `node tests/test_redesign_browser.cjs --fixture-assets` | Réussi avec ressources statiques fournies par le test et API locale réelle : accueil, recherche positive et vide, carte, fiche, recherche arabe, changement de langue, menu mobile et premiers déplacements au clavier. |
| Parcours sans interception | `node tests/test_redesign_browser.cjs` | Cinq exécutions consécutives réussies après correction du transfert de Leaflet, contre le serveur local et sans interception des ressources. |
| Affichage | Test navigateur automatisé | Absence de débordement vérifiée sur l'accueil en arabe à 390 et 320 px, puis à 320 px avec taille de texte racine à 200 %. Ce n'est pas un audit complet de zoom ou d'accessibilité. |
| Traductions | `node tests/test_redesign_translations.cjs` | Présence des clés et détection de certaines corruptions d'encodage vérifiées. La qualité linguistique reste à faire relire. |
| GIS historique | `node tests/test_gis_security.js` | Tests d'échappement et d'injection dans les fenêtres cartographiques réussis, sur le périmètre couvert par le test. |
| Dépendances | `py -3.12 tools/audit_dependencies.py` | Aucun avis signalé pour les versions explicitement contrôlées lors de cette exécution. Ce contrôle ne constitue pas un inventaire complet ni une revue des licences. |

Les références des pages institutionnelles ont été comparées au manifeste local ; leur contenu et leur disponibilité réelle auprès de l'AFI ne sont pas validés par ce contrôle.

## Corrections apportées

- Recherche par noms arabes de zones et de gouvernorats disponibles dans l'instantané, avec affichage arabe lorsque ces noms existent.
- Rétablissement de traductions corrompues, localisation du libellé du sélecteur de langue et du lien d'accès au contenu.
- Protection de la mise à jour différée de la carte après navigation ; le test attend également la fin du chargement des résultats avant de changer de vue.
- Lors d'un échec reproductible, le transfert du script Leaflet était réinitialisé après 130 304 octets sur 143 908. Le serveur local propose maintenant sa compression gzip aux navigateurs compatibles ; un test vérifie que le contenu décompressé est identique à l'original. Cinq parcours consécutifs ont ensuite réussi, sans garantir l'absence de toute panne réseau future.
- Ajout de contrôles automatisés sur les traductions, les recherches limites, les chemins HTTP et les principaux parcours.

## Travaux restant avant une mise en production

1. Faire vérifier les traductions, les contenus, les données, les prix et les statuts par l'AFI ; préciser leur fraîcheur et leurs droits d'utilisation.
2. Réaliser une évaluation complète de l'accessibilité : clavier sur tous les parcours, lecteur d'écran, contrastes, zoom et tests avec des utilisateurs.
3. Tester les services officiels, les formulaires et les parcours réels une fois les accès et contrats disponibles. Les pages institutionnelles liées restent en français.
4. Effectuer un audit de sécurité et de configuration sur l'environnement de production autorisé, une revue complète des dépendances et licences, ainsi que des tests de performance et de compatibilité.

Le serveur de démonstration écoute uniquement sur la machine locale. Les résultats ci-dessus ne constituent ni une certification d'accessibilité ni une validation de sécurité ou de disponibilité du site officiel.
