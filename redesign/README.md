# Refonte locale AFI

Cette application est une démonstration non officielle en lecture seule. Elle utilise l'instantané local dans `gis/data/`, dont la capture initiale date du 24 novembre 2026. Les fichiers ont pu être complétés après cette date ; aucune date de mise à jour métier n'est connue. Les statuts, prix de zone et disponibilités ne constituent pas des informations officielles en temps réel.

## Démarrage

Depuis la racine du projet, exécuter `py -3.12 redesign/server.py --port 8002`, puis ouvrir `http://127.0.0.1:8002/`. `START_WINDOWS.bat` démarre aussi cette application, le GIS historique sur 8001 et la copie institutionnelle sur 8000. Les liens vers les documents, l'agence, les actualités et le contact ouvrent les pages capturées en français sur le port 8000.

Le site offre une interface française, anglaise et arabe avec prise en charge RTL. Les traductions doivent être relues ; les noms de zones sont affichés en arabe lorsque la capture les contient, sinon en français. Les pages institutionnelles liées restent en français. La recherche accepte les noms de zone et de gouvernorat en français ou en arabe. Les filtres portent sur la zone, le texte, la superficie minimale, le prix indicatif maximal de zone et le code de statut. Les résultats sont paginés. La carte utilise les fonds OpenStreetMap capturés localement : ils sont partiels et les limites ne sont pas cadastrales.

Les demandes et formulaires ne sont pas reliés à l'AFI ; les POST sont refusés. Aucun chatbot n'est inclus. Le serveur n'écoute que sur `127.0.0.1` et n'est pas destiné à un déploiement public. L'intégration officielle nécessite les contrats, accès, autorisations et validations décrits dans `docs/architecture/`.

## Vérification

- `py -3.12 -m unittest discover -s tests -p test_redesign_catalog.py -v` : contrat local, filtrage, pagination, erreurs et lecture seule.
- `node tests/test_redesign_browser.cjs` : parcours Chromium contre le serveur local en cours d'exécution sur 8002.
- `node tests/test_redesign_browser.cjs --fixture-assets` : les ressources statiques sont fournies par le test pour contourner les chargements locaux intermittents ; les appels API utilisent toujours le serveur réel. Le test couvre accueil, recherche, carte, fiche, arabe RTL et menu mobile.
- `node tests/test_redesign_translations.cjs` : présence des traductions et détection de corruptions d'encodage courantes.
- `py -3.12 -m unittest tests.test_local_http -v` : durcissement commun aux trois serveurs (refus des en-têtes `Host` étrangers contre le DNS rebinding, en-têtes de sécurité, absence de listage de répertoires, compression gzip, méthodes d'écriture refusées) et tri du catalogue.

Le détail des essais et des points à résoudre figure dans `docs/audit/04-validation-phase7.md`. Après correction du transfert de Leaflet, cinq parcours navigateur consécutifs ont réussi sans interception.

Pour le suivi local, exécuter `py -3.12 tools/check_local_health.py` après avoir démarré le serveur. La routine et les procédures d'incident sont documentées dans `docs/architecture/phase-8-suivi-maintenance.md`.

L'accueil (`public/story.js`) montre, au fil du défilement, un lot d'une zone industrielle qui devient une usine (terrain, plan, chantier, usine). Il lit une séquence d'images photoréalistes dans `public/animation/factory/`, produite à partir d'une vidéo générée par IA avec `py -3.12 tools/make_hero_frames.py usine.mp4` ; le prompt et la procédure figurent dans `docs/design/prompt-video-hero-usine.md`. Tant que cette séquence n'existe pas, une illustration dessinée par programme la remplace. Il s'agit d'un projet fictif. L'ancienne séquence d'images d'une maison (`public/animation/construction/`, issue d'une vidéo générée par IA) n'est plus utilisée et peut être supprimée.

## Ergonomie et sécurité (révision du 28 novembre 2026)

- La recherche est reflétée dans l'adresse (`#terrains?q=…&tri=…&page=…&vue=carte`) : lien partageable, bouton Retour et rechargement conservent filtres, tri, page et vue. Une page hors limites est ramenée à la dernière page.
- Tri par superficie ou prix (paramètre `tri`), pagination numérotée, compte et plage de résultats, cartes de résultats cliquables, badges de statut différenciés, filtres repliables sur mobile, carte cadrée sur les zones et limitée aux niveaux de zoom dont les fonds ont été capturés.
- Fil d'Ariane hiérarchique, page courante signalée dans la navigation, titre de document par page, lien d'évitement corrigé (il ne modifie plus la route), appel à l'action et « Passer l'introduction » sur l'accueil, fiche introuvable distinguée d'une erreur réseau.
- `local_http.py` (racine) mutualise le durcissement des serveurs 8000, 8001 et 8002. La CSP de la refonte interdit désormais les styles en ligne. Les ressources statiques sont revalidées (`no-cache`) ou mises en cache une semaine pour les fichiers versionnés et les images de l'animation ; l'API reste en `no-store`.
- Sur le poste de validation, un filtrage HTTP local tronquait par intermittence les réponses non compressées de plus de 64 Ko sur les ports 8000 à 8005 (le même serveur était fiable sur le port 8105). La compression gzip généralisée contourne le problème : la carte GIS du port 8001, qui restait vide, se charge à nouveau.

Les pages institutionnelles et traductions n'ont pas été validées par le propriétaire du site. Les services en temps réel, la sécurité de production, les tests complets d'accessibilité et les droits d'exploitation restent hors de portée de cette démonstration.
