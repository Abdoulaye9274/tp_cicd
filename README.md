# TP CI/CD — Intégration et Déploiement Continu

Dépôt réalisé dans le cadre du cours d'Intégration et Déploiement Continu (`EXO_CI`).

## Objectifs du projet

- Mettre en place un pipeline d'intégration continue (CI) avec GitHub Actions.
- Automatiser l'exécution des tests et la vérification de la qualité du code à chaque `push` ou `pull request`.
- Automatiser le build et le déploiement continu (CD).

## Structure du projet

```text
.
├── .github/
│   └── workflows/       # Fichiers de configuration des pipelines CI/CD
├── src/                 # Code source de l'application
├── tests/               # Tests unitaires et d'intégration
└── README.md
