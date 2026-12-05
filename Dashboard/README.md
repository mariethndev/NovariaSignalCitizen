# Novaria Signal Citizen — Dashboard Agents

Interface agents municipaux développée en **React + TypeScript + Vite** permettant de consulter, filtrer et traiter les signalements citoyens ainsi que de suivre les statistiques de la ville.

---

## 1. Prérequis

| Outil | Version minimale | Vérification |
|---|---|---|
| Node.js | 20+ (recommandé : 22+) | `node -v` |
| npm | 10+ | `npm -v` |

---

## 2. Installation

Depuis la racine du dépôt :

```bash
cd Dashboard
npm install
```

---

## 3. Configuration des variables d'environnement (`.env`)

Le Dashboard utilise un fichier d'environnement basé sur [`.env.example`](./.env.example).

1. Créez votre fichier local à partir du modèle (dans le dossier `Dashboard/`) :

```bash
cp .env.example .env
# (ou .env.local — les deux sont ignorés par Git)
```

2. Variables disponibles :

| Variable | Exemple | Rôle |
|---|---|---|
| `VITE_API_CIBLE` | `http://127.0.0.1:3001` | URL du serveur API. En développement, `vite.config.ts` relaie automatiquement `/api/*` vers cette cible pour éviter les erreurs CORS. |
| `VITE_API_TOKEN` | `demo-agent` | Jeton envoyé dans l'en-tête `Authorization: Bearer <token>`. |

### Changer d'API ou de profil de test
- **Changer d'API** (autre port ou serveur backend réel) : modifiez uniquement `VITE_API_CIBLE` dans `.env` puis relancez `npm run dev`. Aucun composant React n'est à modifier grâce à `api/client.ts` et `api/adaptateur.ts`.
- **Jetons disponibles sur l'API pédagogique** :
  - `demo-agent` : lecture (`GET`) + changement de statut (`PATCH`)
  - `demo-lecteur` : lecture seule (`GET`, renvoie `403` sur `PATCH`)
  - `demo-citoyen` : dépôt uniquement (renvoie `403` sur les routes agents)

> **Sécurité :** `.env` et `*.local` sont listés dans [`.gitignore`](./.gitignore). Seul `.env.example` (sans secret réel) est versionné dans Git.

---

## 4. Lancement en développement

Deux terminaux sont nécessaires :

### Terminal 1 — API pédagogique (port `3001`)
Depuis la **racine du dépôt** (`NovariaSignalCitizen/`) :

```bash
node PFR_Front_Kit_Equipe/PFR_Front_Kit_Equipe/api-pedagogique/server.mjs
```

Options utiles pour les tests :
- `--aleatoire` : ajoute une latence aléatoire (0 à 1,5 s) pour tester l'annulation des requêtes (`AbortController`).
- `--port 3005` : change le port (pensez à reporter le port dans `Dashboard/.env`).

### Terminal 2 — Dashboard Vite (port `5173`)
Depuis le dossier `Dashboard/` :

```bash
npm run dev
```

Ouvrez ensuite `http://localhost:5173` dans votre navigateur.

---

## 5. Routes API consommées

| Route | Usage | État |
|---|---|---|
| `GET /api/signalements?district=&status=&q=` | Liste filtrable des signalements | Simulé (API pédagogique) |
| `GET /api/signalements/:id` | Fiche détaillée + historique | Simulé (API pédagogique) |
| `PATCH /api/signalements/:id` | Transition de statut (`in_progress`, `resolved`, `rejected`) | Simulé (API pédagogique) |
| `GET /api/stats` | Statistiques globales, par statut et par quartier | Simulé (API pédagogique) |

---

## 6. Architecture du dossier `Dashboard/`

```text
Dashboard/
├── .env.example              # Modèle des variables d'environnement (versionné)
├── vite.config.ts            # Proxy /api vers VITE_API_CIBLE + accès aux assets racine
├── domain/
│   └── signalement.ts        # Types métier (Signalement, SignalementDetail, Statistics, filtres)
├── api/
│   ├── client.ts             # Client HTTP générique apiFetch<T>, token Bearer, classe ErrorAPI
│   ├── adaptateur.ts         # Traduction DTO bruts (snake_case) → types domain/ (camelCase)
│   └── service.ts            # Fonctions métier appelées par les hooks (GET / PATCH + AbortSignal)
├── hook/
│   └── useStatisticsAndSignalement.ts  # Hooks React (useStatistics, useSignalement, useSignalementDetails)
└── src/
    ├── App.tsx               # Orchestration responsive (mobile 3 écrans / desktop master-detail)
    ├── utils/format.ts       # Libellés FR, transitions autorisées, dates et images par catégorie
    └── components/           # Header, HeroBanner, SignalementList, SignalementDetailView, StatisticsView, Footer
```

---

## 7. Scripts disponibles

| Commande | Action |
|---|---|
| `npm run dev` | Lance le serveur de développement Vite (`http://localhost:5173`) |
| `npm run build` | Vérifie TypeScript (`tsc -b`) et génère le build de production (`dist/`) |
| `npm run lint` | Lance ESLint sur l'ensemble du projet |
| `npm run preview` | Prévisualise le build de production |
