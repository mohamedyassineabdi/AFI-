# Phase 4 — Direction et système de design AFI

## Statut et ouverture

Ouvrir [prototype.html](prototype.html) dans un navigateur récent. Il s'agit d'une maquette navigable locale et non officielle, distincte de l'application ; les terrains, zones, chiffres et statuts sont fictifs. Aucun formulaire ne transmet de données. Les contacts, documents, conditions et traductions restent à confirmer.

La direction cherche à rendre le foncier industriel compréhensible : structure claire, bleu institutionnel, accent rouge discret et tracés géométriques inspirés des parcelles. La carte est représentée par une illustration, pas par une géographie réelle. Le prototype réserve l'intégration future d'une aide sans imposer un chatbot au parcours.

## Couleurs et rôles

| Jeton | Valeur | Utilisation |
|---|---|---|
| Encre | `#132e42` | Titres et texte principal sur blanc |
| Texte secondaire | `#4e626f` | Explications et métadonnées sur blanc ou fond clair |
| Action | `#0b4965` | Boutons principaux et liens sur fond blanc |
| Bande sombre | `#07354c` | En-tête secondaire et pied de page, texte blanc |
| Accent | `#b52b36` | Repères éditoriaux et détails, jamais seul pour transmettre un état |
| Surface | `#f2f6f6` | Fonds de section |
| Bordure | `#d5e0e4` | Séparations, pas texte ou indicateur seul |
| Focus | `#a12e0d` | Contour clavier visible, à vérifier sur chaque fond |

Les valeurs sont une proposition dérivée de l'usage institutionnel et ne remplacent pas la charte officielle. Les couples de texte principaux doivent atteindre 4,5:1 au minimum ; les résultats calculés figurent dans le bilan de vérification. Les contrastes des éléments graphiques, focus et états doivent aussi être vérifiés dans les contextes réels.

### Contrastes calculés

| Premier plan / fond | Rapport |
|---|---:|
| Encre `#132e42` / blanc | 14,03:1 |
| Texte secondaire `#4e626f` / blanc | 6,36:1 |
| Texte secondaire `#4e626f` / surface `#f2f6f6` | 5,84:1 |
| Action `#0b4965` / blanc | 9,74:1 |
| Blanc / bande sombre `#07354c` | 12,94:1 |
| Accent `#b52b36` / blanc | 6,24:1 |
| Statut `#184e38` / `#e7f2ec` | 8,38:1 |
| Avertissement `#513a12` / `#fff5dc` | 9,85:1 |

Ces calculs portent sur les couleurs déclarées, sans tenir compte des images, de l'anticrénelage ni des variations d'état.

## Typographie et grille

Police système Arial/sans-serif pour le prototype, avec une police arabe adaptée à choisir lors de l'intégration. Texte courant 16 px / interligne 1,5 ; titre de page 38 px sur écran large et 31 px sur mobile ; titre d'accueil 33–52 px selon la largeur ; légendes 13 px. Utiliser des unités relatives et laisser le texte se redimensionner dans l'implémentation finale.

Conteneur maximum 1 180 px, marges latérales de 24 px sur grand écran et 16 px sur petit écran. Échelle d'espacement : 4, 8, 12, 16, 24, 36, 48 et 56 px. Grille à trois cartes sur grand écran, une colonne sur mobile ; la recherche passe d'une colonne de filtres et une colonne de résultats à une seule colonne sous 850 px. À 450 px et moins, filtres, cartes et caractéristiques s'empilent.

## Composants et comportements attendus

| Composant | Comportement |
|---|---|
| Navigation | Liens identifiables ; menu mobile avec état développé ; lien d'évitement et focus visible. Le sélecteur de langue est représenté visuellement mais reste à implémenter. |
| Bouton | Action principale bleue, secondaire contour bleu ; libellé verbal, hauteur cible de 46 px ; états survol et focus. Ajouter chargement et désactivé au produit final. |
| Champ | Label persistant, unité dans le label, valeur et erreur explicite ; ne pas dépendre du placeholder. |
| Filtres | Application et réinitialisation explicites ; nombre de résultats annoncé ; conserver les critères entre les vues et en revenant de la fiche dans le produit final. |
| Liste / carte | Deux vues des mêmes résultats ; information textuelle accessible en complément de la carte ; la carte de cette maquette est illustrative et ne permet pas de sélectionner un terrain. |
| Statut | Texte explicite accompagné d'une couleur ; « à confirmer » si la source n'est pas fiable. Ne pas afficher un lot fictif comme réellement disponible. |
| Fiche | Source, date, surface, unité, prix et état ; valeur manquante explicitée. L'action mène aux démarches ou au contact confirmé. |
| Message | Différencier chargement, aucun résultat, erreur réseau, données manquantes et service indisponible. Pas de confirmation d'envoi fictive. |
| Documents | Titre, type, langue, version et disponibilité ; aucune pièce fictive ne doit télécharger un contenu réel. |

## Parcours représentés

1. Accueil → Trouver un terrain → filtrer → fiche du lot A-12 → démarche → contact.
2. Recherche → bascule liste/carte illustrative → réinitialisation ou résultat vide.
3. Démarches → documents → recherche textuelle → contact.
4. Contact → état de service indisponible. Aucun envoi n'est effectué.

Le second résultat de recherche ne possède volontairement pas de fiche maquettée. Les filtres ne persistent pas après navigation et la carte n'est pas interactive : ce sont des limites du prototype, et non le comportement spécifié du produit final.

## Mobile, langues et accessibilité

Le menu s'empile sur mobile ; les cartes, filtres et fiche deviennent une colonne. Préserver les mêmes informations et actions ; ne pas bloquer le zoom ; viser une utilisation confortable au toucher et un focus visible. Les mouvements sont facultatifs ; le prototype ne présente aucune animation indispensable.

Les trois langues restent prévues. La version arabe devra être rédigée et vérifiée par un locuteur, avec `lang="ar"`, `dir="rtl"`, mise en page miroir logique et ordre de lecture correct. Les libellés anglais nécessitent également validation. Le prototype est en français : les textes du sélecteur de langue ne changent pas la langue.

## États complémentaires pour l'implémentation

- **Chargement** : « Chargement des terrains… » avec statut annoncé, sans bloquer la navigation.
- **Aucun résultat** : proposer de modifier ou réinitialiser les critères.
- **Erreur réseau** : « Les terrains n’ont pas pu être chargés. Réessayer. » et bouton de nouvelle tentative.
- **Géométrie indisponible** : conserver la fiche et la liste ; expliquer que la carte n'est pas disponible pour cette zone.
- **Donnée ancienne** : afficher la date connue et inviter à confirmer les informations ; ne pas inventer une date.
- **Document manquant** : indiquer qu'il n'est pas disponible et proposer le contact confirmé.
- **Formulaire** : valider chaque champ, annoncer les erreurs et afficher une confirmation uniquement après réponse positive du serveur.

## Critères de validation avant développement

Tester accueil, recherche, fiche, démarches, documents et contact en vue ordinateur et mobile ; clavier seul, zoom 200 %, lecteur d'écran, contrastes et textes agrandis. Faire relire arborescence, données et formulations par les responsables métier ; confirmer identité, traductions, contacts, sources et droits. Aucun de ces accords ou tests utilisateurs n'est présumé obtenu.

## Vérification de cette livraison

Le 27 novembre 2026 : syntaxe JavaScript contrôlée avec `node --check`, présence des sept vues et du logo vérifiée, et contrastes ci-dessus calculés à partir des valeurs CSS. Les liens et les interactions n'ont pas fait l'objet d'un test complet dans un navigateur ; le rendu mobile, le zoom, le lecteur d'écran et la navigation clavier restent à examiner. Les validations métier et utilisateurs restent ouvertes. Le prototype et ce guide sont donc prêts pour revue, mais ne valent pas validation définitive de la phase.
