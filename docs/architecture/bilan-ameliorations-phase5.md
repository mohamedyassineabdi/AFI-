# Bilan des améliorations de la phase 5

## Vérifications locales

- Les contrôles statiques du GIS couvrent désormais la langue du document, le zoom, les noms des boutons et l'association des labels de recherche et de filtres.
- `requirements-hashed.txt` contient les hachages publiés sur PyPI pour les versions figées. Une réinstallation dans un environnement virtuel Python 3.12 avec `pip install --force-reinstall --require-hashes -r requirements-hashed.txt` a réussi. Les hachages attestent la correspondance aux artefacts référencés, pas l'absence de code malveillant.
- `tools/inventory_dependencies.py` produit un inventaire des actifs CSS/JS locaux directement référencés par le GIS, leur taille et SHA-256 ; le résultat est `inventaire-actifs.csv`. Il ne découvre pas les dépendances transitives ou les actifs injectés dynamiquement. Les 23 actifs trouvés existaient lors du relevé ; leurs licences restent à établir.
- Les métadonnées npm consultées pour les versions identifiées indiquent : jQuery 3.8.0 MIT ; Leaflet 1.8.0 BSD-2-Clause ; Ion.RangeSlider 2.3.1 MIT ; DataTables 1.13.1, Responsive 2.4.0 et SearchBuilder 1.4.0 MIT ; Bootstrap 3.3.7 MIT ; Font Awesome 4.5.0 OFL-1.1 et MIT ; Ionicons 2.0.1 MIT. Ce sont des indications de registre, pas une vérification juridique ni une preuve que chaque fichier capturé correspond à l'artefact officiel ; vérifier aussi polices, sous-dépendances, avis de copyright et fonds de carte avant redistribution.
- `tools/audit_dependencies.py` interroge OSV pour les versions explicitement listées ; il signale une erreur si l'audit est indisponible et un code distinct si des avis sont trouvés. Il ne remplace pas un SBOM transitif ni une analyse des licences.
- Douze téléchargements consécutifs du jeu de 150 467 octets ont réussi lors d'une mesure locale. Cela ne démontre pas la disparition des échecs intermittents précédents ni leur cause.
- `tests/test_gis_browser.cjs` accepte `--live` pour tester un serveur GIS déjà démarré sur `127.0.0.1:18761`, sans interception ; sans ce paramètre, le test utilise des fichiers locaux interceptés. Des tests réels ont échoué car jQuery ou la carte n'étaient pas chargés avant le délai ; un autre a chargé la carte, les filtres et les onglets puis échoué sur la liste avec `ERR_CONNECTION_RESET`. Des GET avaient été journalisés. L'origine de l'intermittence reste inconnue. Le test intercepté vérifie également que la modale reçoit le focus et se ferme avec Échap ; il ne remplace pas un lecteur d'écran.
- Lors de la vérification finale, 8 tests Python sur 9 ont réussi et `test_gis_routes` a expiré pendant la lecture d'une réponse, malgré le statut 200 journalisé. Le test isolé avait réussi auparavant. Les tests JavaScript de sécurité ont réussi. Ne pas considérer la suite HTTP comme stable sur cette base.

## Propositions prêtes pour validation

- Contrat de lecture provisoire : `api-fonciere-proposee.yaml`. Il n'est pas connecté à une source officielle et les codes métier restent à confirmer.
- Architecture et exploitation : `securite-exploitation-cible.md`, avec frontières de confiance, environnements et points de décision.

## Travaux ouverts

Reproduire et diagnostiquer la défaillance réelle du chargement navigateur ; valider une suite complète de parcours et un lecteur d'écran. Établir les licences et dépendances transitives, et automatiser leur surveillance dans un dépôt/CI à définir. Le rejeu institutionnel conserve une CSP historique permissive : le nouveau site devra avoir sa propre politique. Enfin, source de vérité, droits, formulaires, contrats et infrastructure doivent être confirmés avec l'AFI. Aucun de ces éléments n'est réputé validé ou déployé.
