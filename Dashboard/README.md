# Novaria Signal Citizen — Dashboard Agents

Interface agents municipaux développée en **React 19 + TypeScript + Vite** permettant de consulter, filtrer et traiter les signalements citoyens ainsi que de suivre les statistiques de la ville.

---

## 1. Prérequis

| Outil | Version minimale | Vérification |
|---|---|---|
| Node.js | 20+ (recommandé : 22+) | `node -v` |
| npm | 10+ | `npm -v` |

---

## 2. Installation

Depuis la racine du dépôt (`NovariaSignalCitizen/`) :

```bash
cd Dashboard
npm install
```

---

## 3. Configuration des variables d'environnement (`.env`)

Le Dashboard utilise un fichier d'environnement basé sur [`.env.example`](./.env.example).

1. Créez votre fichier local à partir du modèle (dans le dossier `Dashboard/`) :

**Sous Windows (PowerShell) :**
```powershell
Copy-Item .env.example .env
# (ou .env.local — les deux sont ignorés par Git)
```

**Sous macOS / Linux (Bash) :**
```bash
cp .env.example .env
# (ou .env.local — les deux sont ignorés par Git)
```

2. Variables disponibles :

| Variable | Exemple | Rôle |
|---|---|---|
| `VITE_API_CIBLE` | `http://127.0.0.1:3001` | URL de base du serveur API (**sans `/api` final**). En développement, `vite.config.ts` relaie automatiquement `/api/*` vers cette cible pour éviter les erreurs CORS. |
| `VITE_API_TOKEN` | `demo-agent` | Jeton envoyé dans l'en-tête `Authorization: Bearer <token>`. |

### Changer d'API ou de profil de test
- **Changer d'API** (autre port ou serveur backend réel) : modifiez uniquement `VITE_API_CIBLE` dans `.env` puis relancez `npm run dev`. Aucun composant React n'est à modifier grâce à `api/client.ts` et `api/adaptateur.ts`.
- **Jetons disponibles sur l'API pédagogique** :
  - `demo-agent` : lecture (`GET`) + changement de statut (`PATCH`)
  - `demo-lecteur` : lecture seule (`GET`, renvoie `403` sur `PATCH`)
  - `demo-citoyen` : dépôt uniquement (renvoie `403` sur les routes agents)

> **Sécurité :** `.env` et `*.local` sont ignorés par Git ([`.gitignore`](./.gitignore)). Seul `.env.example` (sans secret réel) est versionné.

---

## 4. Lancement en développement

Deux terminaux sont nécessaires :

### Terminal 1 — API pédagogique (port `3001`)
Depuis la **racine du dépôt** (`NovariaSignalCitizen/`) :

```bash
node PFR_Front_Kit_Equipe/api-pedagogique/server.mjs
```

Vérification rapide : ouvrez `http://127.0.0.1:3001/api/health` (doit répondre `{"status":"ok"}`).

Options utiles pour les tests :
- `--aleatoire` : ajoute une latence aléatoire (0 à 1,5 s) pour tester l'annulation des requêtes (`AbortController`).
- `--port 3005` : change le port (pensez à reporter le port dans `Dashboard/.env` puis à relancer Vite).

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
| `GET /api/signalements?district=&status=&q=` | Liste filtrable des signalements | Raccordée (API pédagogique) |
| `GET /api/signalements/:id` | Fiche détaillée + historique des statuts | Raccordée (API pédagogique) |
| `PATCH /api/signalements/:id` | Transition de statut (`in_progress`, `resolved`, `rejected`) | Raccordée (API pédagogique) |
| `GET /api/stats` | Statistiques globales, par statut, par quartier + `computed_at` | Raccordée (API pédagogique) |

---

## 6. Fonctionnalités réseau & résilience (CIT 04 / CIT 05)

- **Recherche avec debounce (300 ms)** : `useDebounce` dans `hook/useStatisticsAndSignalement.ts` attend 300 ms après la dernière frappe avant d'interroger l'API, tandis que les filtres *statut* et *quartier* restent instantanés.
- **Annulation des requêtes en vol (`AbortController`)** : chaque changement de filtre ou de fiche sélectionnée annule la requête précédente pour éviter les *race conditions*.
- **Protection anti-double-clic & gestion des conflits `409`** : les boutons de transition sont désactivés pendant le `PATCH` (`updating = true`) et tout message d'erreur métier (`409 Transition interdite`, `403`, `422`, `503`) remonté par `ErrorAPI` s'affiche avec `role="alert"`.
- **Simulation directe par l'URL du navigateur (`withSimulationParams`)** :
  - `http://localhost:5173/?latence=2000` : ajoute 2 s de latence à tous les appels API pour observer les états de chargement.
  - `http://localhost:5173/?panne=1` : simule une panne serveur `HTTP 503` pour vérifier les messages d'erreur et le bouton *« Réessayer »*.

---

## 7. Architecture du dossier `Dashboard/`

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
│   └── useStatisticsAndSignalement.ts  # Hooks React (useDebounce, useStatistics, useSignalement, useSignalementDetails)
└── src/
    ├── App.tsx               # Orchestration responsive (mobile 3 écrans / desktop master-detail)
    ├── utils/format.ts       # Libellés FR, transitions autorisées, dates et images par catégorie
    └── components/           # Header, HeroBanner, SignalementList, SignalementDetailView, StatisticsView, Footer
```

---

## 8. Scripts disponibles

| Commande | Action |
|---|---|
| `npm run dev` | Lance le serveur de développement Vite (`http://localhost:5173`) |
| `npm run build` | Vérifie TypeScript (`tsc -b`) et génère le build de production (`dist/`) |
| `npm run lint` | Lance ESLint sur l'ensemble du projet |
| `npm run preview` | Prévisualise le build de production |

---

## 9. Dépannage rapide

| Problème rencontré | Cause fréquente & solution |
|---|---|
| *"Impossible de se connecter au serveur"* | L'API pédagogique n'est pas lancée : démarrez `node PFR_Front_Kit_Equipe/api-pedagogique/server.mjs` dans un 1er terminal. |
| Erreur `401 Authentification requise` | Le fichier `Dashboard/.env` manque ou a été créé après le lancement de Vite : vérifiez `VITE_API_TOKEN=demo-agent` et relancez `npm run dev`. |
| Erreur `404 Route absente` sur toutes les requêtes | `VITE_API_CIBLE` contient `/api` à la fin : mettez `http://127.0.0.1:3001` (**sans** `/api`) dans `Dashboard/.env` puis relancez Vite. |
| Erreur `403` lors d'un changement de statut | Vous utilisez `demo-lecteur` ou `demo-citoyen` : passez `VITE_API_TOKEN=demo-agent` pour autoriser le traitement (`PATCH`). |
