# Ghibli

Ghibli est une fanbase Studio Ghibli réalisée avec React et Vite. Les films, les personnages et les lieux sont chargés depuis la [Ghibli API](https://ghibliapi.vercel.app).

## Fonctionnalités

- Trois catalogues distincts : films, personnages et lieux.
- Recherche et filtre dans chaque catalogue.
- Pagination avec choix de 6, 9 ou 12 éléments par page.
- Fiches détaillées accessibles depuis les cartes.
- Liens entre les fiches et les éléments associés.
- Messages de chargement, d’erreur et de liste vide.
- Page 404 pour les adresses inconnues.

## Routes

| Adresse | Page |
| --- | --- |
| `/` | Accueil |
| `/catalogue` | Catalogue des films |
| `/catalogue/:id` | Fiche d’un film |
| `/personnages` | Catalogue des personnages |
| `/personnages/:id` | Fiche d’un personnage |
| `/lieux` | Catalogue des lieux |
| `/lieux/:id` | Fiche d’un lieu |

## Installation et lancement

Dans le dossier du projet :

```bash
npm install
npm run dev
```

Vite indique ensuite l’adresse locale à ouvrir dans le navigateur.

## Commandes disponibles

```bash
npm run dev      # Lance le serveur de développement
npm run build    # Crée la version de production dans dist/
npm run preview  # Prévisualise la version de production
npm run lint     # Vérifie le code avec Oxlint
```

## Organisation du code

- `src/main.jsx` démarre React et le routeur.
- `src/App.jsx` charge les données et déclare les routes.
- `src/components/pages/` contient les pages de l’application et les fiches détaillées.
- `src/components/catalog/` contient les cartes et le navigateur partagé des catalogues.
- `src/components/details/` contient les liens entre les fiches.
- `src/components/layout/` contient la navigation principale.
- `src/services/ghibliApi.js` contient les appels à l’API.
