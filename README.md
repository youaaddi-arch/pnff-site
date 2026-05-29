# PNFF — Paris Nord Food Formation

Site web du centre de formation en alternance **Paris Nord Food Formation (PNFF)**,
dédié aux métiers de la restauration.

## Stack technique

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) pour le design
- [React Router](https://reactrouter.com/) pour la navigation
- [PDFKit](https://pdfkit.org/) pour la génération des programmes de formation (PDF)

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil (hero, formations, atouts, alternance) |
| `/formations` | Liste des formations |
| `/formations/:slug` | Fiche formation complète + **fiche d'information Qualiopi** |
| `/alternance` | L'alternance, contrats, rémunération |
| `/candidature` | Formulaire de candidature |
| `/je-recrute` | Espace employeurs |

## Formations

- **Employé polyvalent en restauration** — Titre Professionnel, RNCP38663, niveau 3
- **Commis de cuisine** — Titre Professionnel, RNCP38722, niveau 3

Chaque page de formation présente toutes les informations obligatoires au titre
de **Qualiopi** (indicateur 1 du RNQ) : objectifs, blocs de compétences, public,
prérequis, durée, modalités et délais d'accès, tarif & financement, méthodes
pédagogiques, modalités d'évaluation, accessibilité handicap, débouchés et
indicateurs de résultats. Un **programme de formation au format PDF** est
téléchargeable sur chaque fiche.

## Démarrage

```bash
npm install
npm run dev          # serveur de développement
npm run build        # build de production (dossier dist/)
npm run generate:pdf # régénère les programmes PDF dans public/programmes/
```

## À compléter par PNFF

Les informations à personnaliser sont centralisées dans `src/data/formations.ts`
(objet `CONTACT` et champs marqués « À COMPLÉTER ») :

- Adresse du campus, téléphone, e-mails
- Coordonnées du **référent handicap**
- **Indicateurs de résultats** (taux de réussite, satisfaction, insertion, rupture)

Après modification des données, relancer `npm run generate:pdf` pour mettre à jour
les programmes PDF.
