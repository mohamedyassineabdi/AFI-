# Phase 3 — Architecture de l'information et contenus

Proposition de travail fondée sur les captures et l'audit, à valider avec les responsables métier. Elle décrit le futur site, pas des fonctionnalités déjà en service.

## Objectifs et publics

- Investisseur : repérer un terrain, comparer des zones et comprendre la démarche.
- Entreprise ou citoyen : trouver documents, services, contacts et informations officielles.
- Équipe AFI : publier et maintenir des informations fiables, datées et traduites.

Priorité : réussir le parcours de recherche foncière sans masquer les missions institutionnelles. Le chatbot pourra être ajouté ultérieurement ; aucune démarche ne doit dépendre de lui.

## Arborescence proposée

```text
Accueil
├── Terrains et zones
│   ├── Rechercher un terrain — liste / carte
│   ├── Fiche terrain
│   ├── Explorer les zones industrielles
│   └── Fiche zone — terrains, accès et équipements
├── Services et démarches
│   ├── Trouver et demander un terrain
│   ├── Étapes, conditions et pièces nécessaires
│   └── Autres services de l'agence
├── Documents et cadre juridique
│   ├── Formulaires et modèles
│   ├── Cahiers des charges
│   ├── Textes juridiques et rapports
│   └── Accès à l'information
├── Actualités et appels d'offres
│   ├── Annonces actives
│   └── Archives
├── L'agence
│   ├── Missions, organisation et activité
│   └── Implantations et horaires
└── Contact
    ├── Coordonnées et directions régionales
    └── Formulaire ou service officiel, si disponible
```

Navigation globale : sélecteur de langue explicite, recherche institutionnelle, accès direct « Trouver un terrain » et fil d'Ariane sur les pages internes. La recherche de terrains reste distincte mais clairement nommée. Vérifier que l'arborescence couvre aussi recrutement et marchés publics selon le mandat réel et les services existants.

## Parcours cibles

### A. Trouver un terrain

Accueil → recherche par région/zone → liste et carte synchronisées → filtres de superficie, prix et statut → fiche terrain → démarche officielle ou contact. Les filtres et la sélection restent conservés entre carte et liste. Les unités et la date des données sont visibles.

États nécessaires : chargement, aucun résultat, erreur de service, données non disponibles, information obsolète et disponibilité à confirmer. Une géométrie absente n'implique pas qu'aucun terrain n'existe. Ne pas simuler une réservation ou afficher un succès de soumission sans service métier réel.

### B. Comprendre une démarche

Services → choix de la démarche → conditions, étapes, délais lorsqu'ils sont confirmés et pièces nécessaires → documents à télécharger → canal officiel de dépôt ou contact. Afficher les exigences validées et la date de mise à jour ; ne pas inventer de délai ou de procédure.

### C. Trouver une zone ou un document

Zones → filtrage par région et état d'aménagement → fiche zone ; ou Documents → recherche et filtres par type/langue → fiche documentaire avec téléchargement. Les annonces et documents périmés portent un statut et restent accessibles dans les archives lorsque nécessaire.

### D. Contacter l'agence

Contact → choix du sujet et de la région → coordonnées appropriées ou formulaire officiel → confirmation réelle et instructions. Si le service est indisponible : message explicite et canal alternatif confirmé.

## Modèles de contenu proposés

| Type | Champs minimums | Règles et incertitudes |
|---|---|---|
| Zone | Identifiant, noms FR/AR/EN, gouvernorat, état d'aménagement, description, localisation, accès, équipements, source et date. | Marquer les champs manquants ; vérifier géométrie et distances. |
| Terrain | Identifiant stable, zone, numéro, surface m², statut métier, prix et unité si confirmés, géométrie si disponible, source et date. | Statut/prix indicatifs tant que non validés ; éviter toute exposition de données personnelles. |
| Démarche | Titre, public concerné, conditions, étapes, pièces, canal, contact et date de mise à jour. | Un responsable métier valide chaque version ; aucune promesse non vérifiée. |
| Document | Titre, type, langue, version/date, format, taille, description et lien. | Vérifier accessibilité du fichier, validité et lien avant publication ; conserver archives identifiées. |
| Annonce | Titre, résumé, date, échéance, statut, contenu, source et contact. | Définir les règles de passage en archive et le responsable éditorial. |
| Contact | Service, région, adresse, téléphone, horaires et date de vérification. | Publier uniquement des coordonnées confirmées. |

## Gestion des langues et des contenus

Chaque contenu dispose d'un identifiant commun et de versions traduites indépendantes. Afficher la langue et un message clair lorsqu'une traduction manque ; ne pas remplacer silencieusement un contenu par une traduction supposée. L'arabe nécessite la direction RTL, des composants adaptés et des essais réels. Ne pas supposer que tous les contenus actuels sont équivalents entre langues.

Pour chaque contenu récupéré, enregistrer URL source, type, langue, date de capture, état du lien, propriétaire éditorial, décision **conserver / actualiser / archiver / retirer**, et validation. Commencer par l'accueil, les démarches, les zones, les documents, les contacts et les annonces. Les décisions de suppression ou d'archivage appartiennent aux responsables métier.

## Décisions et dépendances avant maquette

1. Confirmer les publics prioritaires et les démarches réellement proposées en ligne.
2. Identifier la source de vérité des terrains, la fraîcheur acceptable et la signification officielle des statuts.
3. Confirmer les langues obligatoires, traductions disponibles et responsables de validation.
4. Confirmer les intégrations, formulaires et contacts opérationnels.
5. Choisir les contenus à conserver et préciser les droits de publication.
6. Vérifier visuellement les parcours existants avant de figer l'organisation et les maquettes.

## Critères pour passer au design

Les parcours ci-dessus doivent être validés avec le métier ; les contenus prioritaires et leurs propriétaires doivent être identifiés ; chaque état de donnée doit avoir un libellé ; les limites des services externes doivent être connues. Les questions non résolues sont conservées comme hypothèses, sans bloquer les maquettes exploratoires.
