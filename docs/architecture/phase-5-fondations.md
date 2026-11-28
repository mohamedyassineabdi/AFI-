# Phase 5 — Fondations techniques et sécurité

Date : 27 novembre 2026. Ce document distingue la démonstration locale existante de l'architecture cible. Il ne décrit pas un système officiel opérationnel. Complément : les scripts GIS ont été renforcés après la rédaction initiale ; voir le bilan en fin de document.

## Décisions de cadrage

- La copie existante reste une source de référence en lecture seule, séparée du prototype `docs/design/prototype.html`. Elle ne constitue ni le backend cible, ni une base de données de production.
- Le futur site sert des pages et une recherche foncière accessibles ; l'information métier provient d'un service AFI autorisé, jamais des fichiers de démonstration par défaut. Les démarches et soumissions ne sont activées qu'après raccordement et validation.
- La technologie du futur frontend et du backend reste à choisir après confirmation des hébergements et des intégrations ; les scripts Python de rejeu ne sont pas un choix de serveur de production. Le chatbot est hors périmètre.

## Responsabilités et flux cibles

```text
Visiteur → site public → API en lecture → adaptateur AFI → source métier validée
                   ↘ contenus publiés → référentiel éditorial validé
                   ↘ démarche/contact → service dédié autorisé (si disponible)
```

L'API cible valide et normalise les données à l'entrée, expose des réponses JSON typées et n'accorde aucune confiance au contenu métier ou aux paramètres reçus. Le frontend traite les champs texte comme des textes et n'interprète jamais les données comme du HTML. Les services de contact, comptes ou traitement des demandes sont indépendants et nécessitent leurs propres contrôles. L'accès en écriture, l'authentification et les rôles ne sont pas implémentés dans ce projet.

## Contrat de données cible à valider

Ces champs sont une proposition d'interface, non des endpoints actuellement disponibles.

| Ressource | Champs minimums | Règles |
|---|---|---|
| Zone | `id`, `nom`, `gouvernorat`, `etat`, `source`, `mis_a_jour_le` | Identifiant stable ; langue et état contrôlés ; champs inconnus explicites. |
| Terrain | `id`, `zone_id`, `numero`, `superficie_m2`, `prix_dt_m2`, `statut`, `source`, `mis_a_jour_le` | Surfaces et prix numériques ou `null` ; aucune disponibilité déduite d'une absence de données ; unités explicites. |
| Géométrie | `zone_id`, `geojson`, `source`, `mis_a_jour_le` | GeoJSON validé, bornes et taille limitées ; distinction entre vide, indisponible et erreur. |
| Document | `id`, `titre`, `langue`, `version`, `url`, `statut` | Provenance et format validés ; URL autorisée ; statut archivé ou actif. |

Chaque réponse devrait porter la source, la date de collecte et la date de mise à jour métier si connue, en distinguant clairement les deux. Les ensembles d'essai doivent être étiquetés et isolés des environnements de production. La correspondance des codes de statut et la fraîcheur maximale nécessitent une validation métier.

## Réalisé sur la copie locale

- `mirror.py` et `gis/server.py` restent liés à l'interface locale uniquement, refusent les POST et ne stockent pas leur contenu ; les petits corps déclarés sont consommés avec un plafond et un délai pour permettre une réponse 405 fiable sous Windows.
- Les deux serveurs envoient `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` et `frame-ancestors 'none'`. Ils continuent à refuser les formulaires via CSP et à désactiver le cache.
- `START_WINDOWS.bat` vérifie désormais les deux dépendances avant le lancement et s'arrête si l'installation ne permet pas de les importer.
- Les tests locaux couvrent les routes, les refus POST, les données capturées, la réécriture, l'import synthétique et les nouveaux en-têtes.

## Sécurité : limites et travaux obligatoires avant production

| Sujet | État réel | Travail restant |
|---|---|---|
| XSS | Le code historique `gis/public/index.html` concatène encore des données dans du HTML et des attributs. | Remplacer tous les points d'injection par des API DOM sûres, valider les données et tester avec des charges malveillantes ; vérifier également DataTables et les bibliothèques. Ne pas présenter ce point comme corrigé. |
| CSP | La politique locale conserve `unsafe-inline` et `unsafe-eval` pour compatibilité ; ce n'est pas une CSP stricte. | Inventorier les dépendances, supprimer les usages incompatibles, déployer d'abord une CSP `Report-Only` sur le futur service puis une politique restrictive vérifiée. Ne pas activer une politique qui casse silencieusement le rejeu. |
| Dépendances | `requirements.txt` donne deux plages de versions ; le GIS inclut des bibliothèques tierces capturées, dont jQuery 2.2.3. | Construire un inventaire avec versions exactes, analyser les vulnérabilités et les licences, remplacer les composants non maintenus ; générer un verrou reproductible pour la pile finale et le vérifier en CI. Aucun scan de vulnérabilités n'a été effectué ici. |
| HTTP / transport | En-têtes locaux ajoutés. | Configurer HTTPS, HSTS après validation des domaines, en-têtes et journalisation sur l'hébergement réel ; ne pas configurer HSTS sur un serveur local HTTP. |
| Écritures et comptes | Aucun backend officiel, authentification ou autorisation dans cette copie. | Définir rôles, contrôle d'accès serveur, sessions sûres, CSRF, validation et limites de débit pour tout service de soumission ; procéder à une revue et à des tests autorisés. |
| Données | Fichiers de capture statiques ; fraîcheur et droits non garantis. | Confirmer source de vérité, minimisation, durée de conservation, droits, classification et exploitation des données personnelles. |
| Exploitation | Démonstration locale. | Hébergement, secrets, sauvegarde et restauration, supervision, correctifs, environnements et réponse aux incidents à définir avec l'opérateur. |
| Vérification | Tests automatisés locaux et contrôles HTTP, pas de test navigateur complet ni audit du service officiel. | Tests d'intégration, accessibilité, navigateur, analyse des dépendances et revue de sécurité autorisée avant mise en ligne. |

## Environnements et validation

1. **Local** : captures et exemples identifiés, écoute sur `127.0.0.1`, aucune soumission ; utiliser `py -3.12 test_replica.py` si Python 3.12 et les dépendances sont installés.
2. **Test d'intégration cible** : données synthétiques ou autorisées, identifiants isolés, services externes simulés et journaux sans données sensibles.
3. **Préproduction** : configuration proche de la production, accès limité et raccordement contrôlé aux services autorisés ; tests complets et validation métier.
4. **Production** : uniquement après validation de la source AFI, de l'hébergement, des droits, de la sécurité et du plan de retour arrière.

Il n'existe pas ici de CI ou d'environnements de préproduction/production configurés. Les étapes ci-dessus sont des exigences, pas des vérifications accomplies.

## Critères d'achèvement de la phase 5

Les renforcements limités de la copie sont vérifiés localement. La phase 5 **n'est pas complète pour une application de production** tant que les points XSS, CSP, dépendances, interfaces et exploitation ci-dessus ne sont pas traités et que les accès et règles métier ne sont pas fournis. La prochaine unité de travail réalisable est l'assainissement du frontend GIS accompagné de tests de non-régression, puis la définition des contrats réels avec le propriétaire des données.

## Complément : sécurité locale et dépendances

- `gis/public/security.js` fournit l'échappement HTML, le contrôle des identifiants de modal et une liste limitée de formats d'images locales ou d'images raster intégrées. Les valeurs injectées dans les popups, modales, résultats et panneaux de la carte sont échappées au point d'affichage ; les colonnes de la liste utilisent le moteur de rendu texte de DataTables. Les tests Node couvrent des valeurs malveillantes dans les popups et modales ainsi que les URL d'image. Cela réduit les risques connus, sans constituer un audit complet de toutes les bibliothèques ou des HTML institutionnels capturés.
- Les scripts en ligne de la carte et de la liste ont été extraits. La CSP du GIS impose désormais `script-src 'self'`, sans `unsafe-inline` ni `unsafe-eval`. Les styles conservent `unsafe-inline`, et la CSP du rejeu institutionnel conserve ces exceptions pour les scripts historiques. Le rejeu institutionnel n'est pas une zone de confiance pour des captures non fiables.
- La carte ne charge plus les scripts de génération PDF et de tableaux qui ne sont pas utilisés par son code ; l'ancien script PDF utilisait `eval`. La liste conserve DataTables. Un appel implicite à `event.preventDefault()` au démarrage de la carte a été corrigé.
- Le GIS charge jQuery 3.8.0 au lieu de jQuery 2.2.3. Bootstrap JS 3.3.7 a été retiré du parcours GIS ; ses fonctionnalités nécessaires de modale et d'onglets sont remplacées par `dialogs.js`, qui limite les sélecteurs acceptés. Une mise à jour intermédiaire vers Bootstrap JS 3.4.1 ne suffisait pas : cette version reste concernée par les avis OSV `GHSA-q58r-hwc8-rm9j` et `GHSA-vxmc-5x29-h64v`. Les fichiers Bootstrap historiques et 3.4.1 restent présents pour inventaire mais ne sont chargés ni par la carte ni par la liste. La feuille de style Bootstrap 3 reste utilisée et le nouveau code de modale nécessite une revue d'accessibilité complète.
- Le 27 novembre 2026, une recherche OSV ciblée ne renvoyait aucun avis pour les huit versions Python du fichier `requirements-lock.txt`, ni pour jQuery 3.8.0, Leaflet 1.8.0, Ion.RangeSlider 2.3.1 et les versions DataTables 1.13.1 / Responsive 2.4.0 / SearchBuilder 1.4.0 déclarées dans les chemins capturés. Cette recherche n'est pas exhaustive et peut évoluer ; elle ne valide ni les licences ni les autres ressources fournies.
- `requirements-lock.txt` fige les versions testées sous Python 3.12. `pip check` réussit dans un environnement virtuel séparé et la suite Python y a réussi une exécution. L'environnement global de l'utilisateur n'a pas été modifié. Le fichier ne contient pas de hachages de paquets : une installation résistante à la substitution nécessite des hachages et une chaîne d'approvisionnement vérifiée.
- La carte et la liste ont rencontré des chargements intermittents interrompus (`ERR_CONNECTION_RESET`) dans le navigateur local. Un essai Chromium avec interception des requêtes et fourniture contrôlée des fichiers locaux sous la CSP GIS a affiché 47 marqueurs, 720 résultats, l'ouverture des filtres, le changement d'onglet et 25 lignes de liste. Les tuiles et fichiers absents génèrent des 404 dans cette simulation. Ce contrôle ne remplace pas un parcours bout en bout sur le serveur réel ni des essais d'accessibilité. Une exécution de la suite a également expiré sur un GET avant de réussir lors d'un nouvel essai. La cause de cette intermittence n'est pas déterminée.

Les paragraphes précédents concernant l'état XSS, jQuery et la CSP GIS décrivent l'état initial ; ce complément indique l'état plus récent. Les obligations de production restent ouvertes, notamment la CSP institutionnelle, la vérification complète des parcours et les services officiels.
