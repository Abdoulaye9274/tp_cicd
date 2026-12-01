# Exercices CI/CD avec GitHub Actions

Ce dépôt contient une petite application Node.js et les trois workflows demandés.

## Workflows

- `exercice-1.yml` : lance les tests à chaque push.
- `exercice-2.yml` : lance manuellement le build et conserve `dist/` comme artefact.
- `exercice-3.yml` : construit l'application une fois, teste l'artefact sur Node.js 20 et 22 sous Ubuntu et Windows, puis sélectionne l'environnement de déploiement.

Les tests utilisent le code source lorsqu'aucun build n'est présent. Dans l'exercice 3, ils utilisent l'application récupérée depuis l'artefact `dist/`.

## Environnements GitHub

Dans **Settings > Environments**, créer :

- `staging` avec la variable `API_URL` égale à `https://api-staging.example.com`.
- `production` avec la variable `API_URL` égale à `https://api.example.com` et une approbation requise avant le déploiement.

Le workflow de l'exercice 3 prépare l'artefact et affiche la cible et son URL. Il ne le publie pas sur un hébergeur : aucune plateforme ni commande de déploiement n'est précisée dans l'énoncé.

## Exécution locale

Avec Node.js 20 ou plus récent :

```sh
npm ci
npm test
npm run build
```

Le build produit `dist/app.js` et `dist/index.html`. Les tests utilisent le module généré si `dist/` existe.
