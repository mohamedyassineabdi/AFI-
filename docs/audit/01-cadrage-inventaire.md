# Phase 1 — Cadrage et inventaire

Date de référence : 27 novembre 2026. Projet : copie locale non officielle du portail AFI et de sa carte foncière. Objectif : préparer une refonte de l'interface et de la sécurité ; le développement du chatbot est hors périmètre.

## Périmètre et provenance

| Ensemble | Situation | Source et limites |
|---|---|---|
| Site institutionnel | Captures HTML et ressources rejouées localement par `mirror.py`. | `institutional/manifest.json` et `institutional/store` ; capture datée, ni exhaustive ni garantie identique au site actuel. |
| Carte foncière | Interface capturée et adaptée, données locales, serveur de démonstration. | `gis/public/index.html`, `gis/server.py`, `gis/data/` ; données figées. |
| Liste des terrains | Page locale reconstruite. | `gis/public/list.html` ; le visuel et le comportement de la liste officielle ne sont pas établis. |
| Services externes, administration et bases métier | Non reproduits. | Aucun code serveur officiel, aucune base officielle ou intégration authentifiée fournis. |
| Chatbot | Absent. | Réserver une intégration future sans définir ici son moteur. |

## Inventaire institutionnel observé

- 2 866 entrées du manifeste : 2 857 corps et neuf redirections. Tous les corps référencés existent ; leur intégrité par hachage n'a pas été recalculée.
- 371 entrées HTML, 584 CSS, 438 JavaScript et 110 PDF. Ce sont des **ressources/URL**, pas nécessairement des pages ou documents uniques.
- Les 33 adresses initiales de `seeds.json` sont présentes après normalisation. Cela ne démontre pas une couverture complète du site.
- La dernière collecte enregistrée indique 3 629 éléments traités, 1 644 nouvelles requêtes et aucune URL en attente dans cette exécution. Une file vide n'est pas une preuve d'exhaustivité.
- 765 échecs historiques : 398 réponses 404, 365 réponses 401 et deux autres erreurs. Classement par URL : 371 de type `bnith__`, 366 API `wp-json`, 21 sous `wp-content`, trois flux et quatre autres. Deux URL ont à la fois une entrée et une erreur : le registre d'échecs n'est donc pas un inventaire de ressources actuellement absentes.
- Parmi les erreurs figurent des CSS Elementor, des images, des ressources de tableau, une page de zones et trois URL de pagination. Leur impact réel sur le rendu et les parcours reste à vérifier. Les 401 ne doivent pas être contournés.
- Français, anglais et arabe figurent dans les captures ; la racine arabe déclare `dir="rtl"`. La parité des contenus et de la navigation reste à évaluer page par page.

## Inventaire cartographique observé

| Donnée locale | Mesure | Interprétation |
|---|---:|---|
| Zones | 47 | Instantané de `gis/data/zones.json`. |
| Lots de la liste | 720 | 607 au code d'état 1 et 113 au code 4 ; la signification métier et l'actualité nécessitent confirmation. |
| Fichiers de géométrie | 47 | 46 non vides, 2 843 objets GeoJSON au total ; `geometry_931705.json` est vide. Un objet n'est pas nécessairement un lot disponible. |
| Fichiers de commodités | 46 | Aucun fichier pour la zone `9302051` ; `gis/collection_failures.json` signale une réponse non interprétable. |

Les nombres de géométries et de commodités ont évolué depuis les déclarations initiales du README et de `COVERAGE.md` : ces documents sont périmés pour ces points. Les prix, états, coordonnées et périmètres doivent être confirmés auprès de leur source métier avant toute utilisation opérationnelle.

## Environnement et exécution

`START_WINDOWS.bat` teste seulement l'import de `bs4` avant de décider d'installer les dépendances. Dans l'environnement observé, `bs4` est installé mais `requests` manque : `python test_replica.py` s'arrête sur `ModuleNotFoundError: requests`. Le script de lancement peut donc sauter l'installation et lancer un serveur institutionnel qui échoue à l'import de `collect_gis` dans les tests ou lors de la collecte ; le service de rejeu lui-même n'importe `requests` que pour la collecte. Ne pas supposer que l'existence de `bs4` garantit un environnement complet.

Une installation dans un dossier temporaire a échoué à cause d'une erreur de vérification du certificat TLS du dépôt de paquets ; aucun contournement TLS n'a été appliqué. Pas de dépôt Git détecté à la racine. Les serveurs locaux se lient à `127.0.0.1`, la démonstration rejette les POST et désactive les formulaires rejoués.

### Complément de vérification du 27 novembre

- Python 3.12 est installé avec `requests 2.32.5` et `beautifulsoup4 4.12.3` ; utiliser `py -3.12` permet d'exécuter les vérifications sans installer de paquets. Ceci ne modifie pas le comportement du lanceur existant, qui peut choisir une autre version.
- Parmi les 21 URL `wp-content` en échec, une possède également une entrée capturée. Sur les 20 restantes, 13 sont directement référencées dans les balises `script`, `link` ou `img` des HTML capturés. Trois CSS Elementor (`widget-blockquote`, `widget-mega-menu`, `widget-nav-menu`) sont référencés par les 371 entrées HTML. Dix autres CSS concernent chacun une entrée, notamment les modèles de demandes en français et en arabe. Une référence ne prouve pas qu'une règle manquante modifie visiblement la page ; l'impact reste à mesurer au navigateur. Les références CSS indirectes et les liens créés par JavaScript n'ont pas été inclus dans ce comptage.

## Points à obtenir pour la suite

1. Propriétaire des contenus et inventaire officiel des pages et documents à conserver.
2. Source métier, fréquence, date de mise à jour et signification des statuts et prix des terrains.
3. Accès autorisé aux backends, aux configurations et aux environnements pour un audit de sécurité complet.
4. Règles métier des demandes, formulaires, contacts et services externes ; traductions validées.
5. Droits et conditions de réutilisation des contenus, cartes et fonds de carte en cas de publication.
