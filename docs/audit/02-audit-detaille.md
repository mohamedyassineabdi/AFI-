# Phase 2 — Audit détaillé

Date : 27 novembre 2026. Périmètre : captures institutionnelles, code du rejeu et interface cartographique locale. Constats statiques et réponse HTTP publique ponctuelle ; aucune intrusion ni test destructif. Le navigateur intégré n'était pas disponible et la tentative de lancement du navigateur local a été bloquée par la politique d'exécution. Aucun rendu, parcours interactif, contraste ou test lecteur d'écran n'a été vérifié en navigateur. Les conclusions visuelles restent ouvertes.

Priorités : P1 = à traiter avant de s'appuyer sur le parcours ou de publier ; P2 = à traiter pendant la refonte ; P3 = amélioration. La priorité indique l'importance du travail, pas la preuve d'exploitation d'une faille.

## Résultats et recommandations

| ID | Priorité | Constat et preuve | Effet / recommandation |
|---|---|---|---|
| UX-01 | P1 | `gis/public/index.html:8` limite le zoom via `maximum-scale=1, user-scalable=no`. | Permettre le zoom et contrôler la mise en page agrandie ; comportement effectif selon navigateur à tester. |
| UX-02 | P1 | `gis/public/index.html:88-91` : boutons à icône sans nom explicite ; champ de recherche sans label explicite. | Ajouter des noms accessibles et une étiquette durable ; tester au clavier et au lecteur d'écran. |
| UX-03 | P1 | `gis/public/index.html:118-123` : les `for` utilisent des underscores alors que les `id` utilisent des tirets. | Associer les labels aux champs et tester les filtres accessibles. |
| UX-04 | P1 | Les données sont des instantanés ; `gis/server.py:22-23` peut renvoyer des résultats vides en l'absence de détails. | Distinguer « aucune donnée disponible » de « aucun résultat », afficher source et date et éviter toute promesse de disponibilité. |
| UX-05 | P2 | `gis/public/index.html:192-209,259` affiche un avertissement modal au démarrage. | Tester son effet sur les visiteurs ; privilégier un avertissement concis, contextualisé et toujours accessible. |
| UX-06 | P2 | La carte et la liste sont distinctes (`index.html:169-176`, `list.html`). La liste est reconstruite. | Vérifier la continuité des filtres et de la sélection ; concevoir liste et carte comme vues d'un même résultat. |
| UX-07 | P2 | Les pages capturées incluent FR/EN/AR ; aucune vérification interactive ou éditoriale exhaustive n'a été faite. | Vérifier équivalence des contenus, navigation, traduction et RTL ; ne pas promettre une parité déjà acquise. |
| UX-08 | P2 | L'accueil public consulté contient des annonces datées 2024–2025 ; leur validité n'a pas été établie. | Ajouter date, échéance et statut ; archiver après validation métier. |
| UX-09 | P2 | `gis/public/list.html` initialise le tableau après `fetch` sans branche de traitement d'échec explicite. | Prévoir message d'erreur et nouvelle tentative ; confirmer le comportement réel en navigateur. |
| SEC-01 | P1 | `gis/public/index.html:412-427,570-574` concatène des propriétés de données dans du HTML. | Risque XSS si des données non fiables atteignent ces propriétés ; utiliser des insertions texte et valider côté serveur. Exploitabilité non démontrée. |
| SEC-02 | P1 | `gis/server.py:12` et `mirror.py:188` autorisent `unsafe-inline` et `unsafe-eval` dans la CSP locale. | Réduire progressivement ces exceptions après suppression des dépendances correspondantes ; mesurer les violations en mode rapport. |
| SEC-03 | P2 | `gis/public/index.html:220` charge jQuery 2.2.3 et plusieurs dépendances anciennes. | Inventorier versions et usages, vérifier les vulnérabilités applicables, remplacer ou mettre à jour ; aucune exploitation n'est déduite de la version seule. |
| SEC-04 | P2 | Le 27 novembre, une seule réponse HEAD de la page française officielle contenait `X-Frame-Options` et `X-Content-Type-Options`, sans CSP ni HSTS visibles. | Vérifier plusieurs routes, redirections et environnements avant décision ; une réponse ne caractérise pas toute l'infrastructure. |
| SEC-05 | P1 avant publication | Code serveur officiel, sessions et administration absents. | Réaliser une revue autorisée de l'authentification, des accès, de la protection CSRF, des formulaires et de l'infrastructure. Non évaluables ici. |
| OPS-01 | P2 | `START_WINDOWS.bat` ne vérifie que `bs4`, alors que `requests` manque dans l'environnement observé. | Vérifier toutes les dépendances et documenter une installation reproductible ; ne pas modifier le script pendant cet audit. |

## Parcours : éléments observés et vérification à faire

| Parcours | Éléments dans les fichiers | À vérifier en conditions réelles |
|---|---|---|
| Accueil → terrain | L'accueil capturé et un lien vers le service de carte existent. | Visibilité de l'action, passage entre services, retour et comportement mobile. |
| Chercher une zone → filtrer | Recherche, filtres de surface/prix et résultats existent dans le code de la carte. | Clavier, résultat zéro, valeurs limites, vitesse, réinitialisation et synchronisation. |
| Carte → détail → intérêt | Popups, données de terrain et démonstration d'intérêt existent ; soumission désactivée localement. | Utilisabilité, compréhensibilité du statut et parcours officiel après sélection. |
| Liste → carte | La liste reconstruite contient recherche, colonnes et retour vers la carte. | Correspondance entre les vues, conservation des filtres, ordre et accessibilité ; comparaison avec la liste officielle. |
| Documents / contact | Pages capturées et formulaires repérés ; formulaires du rejeu désactivés. | Documents disponibles, liens, champs, erreurs, confidentialité et réception côté service officiel autorisé. |
| Changer de langue | Captures en trois langues et racine arabe RTL. | Conservation du contexte, traductions, lisibilité et contrôle des pages sans équivalent. |

## Forces à préserver

Recherche par zone/région, filtres surface/prix, carte et liste, informations de localisation, disponibilité de plusieurs langues. Les serveurs de démonstration sont limités à la boucle locale et les POST sont refusés. Ces protections ne suffisent pas pour une mise en production.

## Protocole de validation restant

Tester sur ordinateur et mobile les parcours ci-dessus, zoom 200 %, navigation clavier et lecteur d'écran ; mesurer contrastes et dimensions sur le rendu réel. Rejouer les URL CSS/JS en échec et identifier leur impact, sans contourner les 401. Tester les formulaires uniquement sur un environnement autorisé. Relever captures, navigateur, taille, résultat et gravité pour chaque anomalie. Les tests locaux n'ont pas pu être lancés car `requests` manque et son installation a échoué sur la validation TLS.

## Complément de vérification du 27 novembre

Python 3.12 dispose des dépendances nécessaires. La commande `py -3.12 test_replica.py` a exécuté six tests : quatre réussis et deux en erreur. Lors d'une seconde exécution, tous les GET prévus dans les deux tests concernés ont répondu, mais les requêtes POST ont provoqué `ConnectionResetError` côté `urllib` malgré la journalisation serveur d'un statut 405. Des POST de contrôle indépendants avec `curl` sur les serveurs locaux ont reçu un 405 et le corps attendu. Cela confirme le refus dans ces deux essais précis, sans expliquer la réinitialisation ni faire passer la suite de tests. Une première exécution a aussi rencontré un délai de lecture ; sa cause n'est pas établie.

Treize ressources `wp-content` non capturées sont directement référencées par les HTML ; trois CSS sont référencées dans les 371 entrées HTML. Voir l'inventaire pour les limites de ce comptage. Vérifier l'effet réel sur menus et mises en page reste prioritaire.
