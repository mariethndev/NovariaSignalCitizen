# Novaria Signal – Citizen (BC01)

**Projet fil rouge CDWFS3 – Licence développeur full stack**  
**Équipe :** Nadir, Marie Thirion et Ludo  
**Mise à jour :** 16/12/2026

Novaria Signal permet à un citoyen de déposer un signalement concernant l’espace public, de consulter son avancement et de retrouver son historique. Un tableau de bord destiné aux agents permet de consulter et de traiter les signalements. Le projet comprend une landing page, une application citoyenne Symfony/Twig, un dashboard React et une API pédagogique commune pour la recette intégrée.

> **Guides liés dans le dépôt :**
> - Vue d’ensemble & démarrage rapide : [`../README.md`](../README.md)
> - Documentation détaillée du Dashboard React : [`../Dashboard/README.md`](../Dashboard/README.md)
> - Ce document détaille l’installation complète d’équipe et la **recette automatisée Playwright (CIT 06)**.

### Sommaire
1. [Accéder au dépôt GitHub](#1-accéder-au-dépôt-github) · 2. [Contenu du dépôt](#2-contenu-du-dépôt) · 3. [Prérequis et versions](#3-prérequis-et-versions) · 4. [Installation des dépendances](#4-installation-des-dépendances) · 5. [Démarrage (4 terminaux)](#5-démarrage-du-projet--quatre-terminaux) · 6. [Application citoyenne (CIT 03)](#6-application-citoyenne--cit-03) · 7. [API pédagogique & état d’intégration](#7-api-pédagogique-architecture-et-réel-ou-simulé) · 8. [Configuration et sécurité](#8-configuration-et-sécurité) · 9. [Tests et recette Playwright (CIT 06)](#9-tests-et-recette--cit-06) · 10. [Dépannage rapide](#10-dépannage-rapide) · 11. [Versionnement et points restant à valider](#11-versionnement-et-points-restant-à-valider) · 12. [Usage de l’IA](#12-usage-de-lia)

## 1. Accéder au dépôt GitHub

- **Dépôt :** [mariethndev/NovariaSignalCitizen](https://github.com/mariethndev/NovariaSignalCitizen)
- **Branche commune :** `main`
- **URL de clonage :** `https://github.com/mariethndev/NovariaSignalCitizen.git`

Si le dépôt est privé, il faut disposer d’un accès GitHub autorisé par le propriétaire du dépôt et accepter l’invitation avant de le cloner. Le lien seul ne donne pas les droits d’accès. En cas d’erreur `Repository not found`, vérifier l’URL, le compte GitHub utilisé et les autorisations.

### Cloner le projet (première installation)

Ouvrir PowerShell ou le terminal de VS Code dans le dossier où installer le projet. Sous Windows, par exemple :

```powershell
cd C:\xampp\htdocs
# Si XAMPP n'est pas installé, choisir un autre dossier de travail.
git clone -b main https://github.com/mariethndev/NovariaSignalCitizen.git novaria-github
cd novaria-github
code .
```

`code .` est facultatif : il ouvre le projet dans VS Code si la commande est disponible.

### Récupérer les dernières modifications (projet déjà cloné)

Depuis le dossier `novaria-github` :

```powershell
git status
git remote -v
git switch main
git pull --ff-only origin main
```

Si `git status` signale du travail local non enregistré, le sauvegarder ou le committer sur la branche de travail avant de changer de branche. En cas de conflit ou de divergence, demander à l’équipe avant de forcer une opération Git. Ne pas recloner le dépôt à chaque mise à jour.

## 2. Contenu du dépôt

Les chemins correspondent à l’organisation locale observée le 15/12/2026. Vérifier leur présence après le clonage de `main`, car certains fichiers peuvent encore être uniquement locaux ou sur une autre branche.

| Partie | Dossier | Mission | Responsable |
| --- | --- | --- | --- |
| Landing page (HTML, CSS, JS) | `LandingPage/` | CIT 02 | Nadir |
| Application citoyenne (Symfony, Twig, Symfony UX) | `AppliCitoyen/` | CIT 03 | Marie |
| Dashboard (React, Vite) | `Dashboard/` | CIT 04, CIT 05 | Ludo |
| API pédagogique | `PFR_Front_Kit_Equipe/api-pedagogique/` | Recette intégrée | Équipe / kit formateur |
| Documentation et contrat API | `docs/` | CIT 01, CIT 05, CIT 06 | Équipe |
| Tests automatisés Playwright | `verification/` | CIT 06 | Équipe |
| Preuves de recette | `docs/preuves/` | CIT 06 | Équipe |
| Ressources statiques communes | `assets/` | Ressources du projet | Équipe |

```text
novaria-github/
├── AppliCitoyen/
├── Dashboard/
├── LandingPage/
├── assets/
├── PFR_Front_Kit_Equipe/       # kit pédagogique à récupérer si absent
│   └── api-pedagogique/
├── docs/
│   ├── contrat-api.yaml
│   ├── recette.md             # à compléter / vérifier sur main
│   └── preuves/
│       └── playwright-e-sig.txt # preuve du 11/12, si versionnée
├── verification/
│   ├── playwright.config.js   # configuration attendue du kit du 09/12
│   ├── installation.spec.js   # test préalable du kit
│   └── parcours-critique.spec.js
├── package.json              # Playwright à la racine
├── package-lock.json
├── .gitignore
└── README.md
```

> Si `PFR_Front_Kit_Equipe/` manque, récupérer la version du kit du **9 décembre 2026** distribuée par le formateur sur Teams. 
Installer l’API dans le chemin indiqué (ou adapter les commandes à son emplacement). Ne pas publier les ressources pédagogiques si leur redistribution n’est pas autorisée. Si les fichiers de configuration et d’installation de `verification/` manquent, suivre la fiche de mise à jour du kit et conserver la version du scénario `parcours-critique.spec.js` adaptée par l’équipe.

## 3. Prérequis et versions

| Outil | Version / précision |
| --- | --- |
| Git | Nécessaire pour cloner et synchroniser le dépôt |
| PHP | PHP 8.3+ recommandé ; environnement de Marie : PHP 8.5.11. Vérifier la compatibilité définie dans `AppliCitoyen/composer.json` et `composer.lock`. |
| Composer | 2.x |
| Symfony | 7.4 pour l’application citoyenne documentée |
| Twig / Symfony UX | Versions définies dans `composer.lock` ; AssetMapper et Stimulus |
| Node.js | 22.13+ recommandé pour l’équipe ; le kit Playwright du 09/12 indique au minimum Node 20. Vérifier aussi `Dashboard/package.json`. |
| npm | Version compatible avec Node et les fichiers lock ; version 10 ou supérieure recommandée |
| Navigateur | Chrome / Chromium, Firefox ou Edge pour les tests manuels ; Chromium pour Playwright si configuré ainsi |
| VS Code | Facultatif (ou autre éditeur) |

Vérifier que les commandes sont disponibles dans le terminal :

```powershell
git --version
php -v
composer --version
node -v
npm -v
```

Sous Windows avec XAMPP, PHP doit être accessible dans le `PATH` (par exemple `C:\xampp\php`). Si `php` n’est pas reconnu, vérifier ce chemin et rouvrir le terminal. Symfony CLI n’est pas nécessaire : le serveur PHP intégré est utilisé en développement.

Les versions exactes des dépendances sont définies par `composer.lock` / `package-lock.json`. Ne pas supprimer ces fichiers pour contourner une erreur d’installation.

## 4. Installation des dépendances

Les commandes suivantes sont à exécuter depuis la racine du dépôt (`novaria-github`).

### 4.1. Application citoyenne (Symfony)

```powershell
cd AppliCitoyen
composer install
composer check-platform-reqs
cd ..
```

`composer install` installe les dépendances PHP dans `vendor/`. Ne pas utiliser `composer update` pour une installation standard, car cela peut modifier les versions du projet.

Vérifier la configuration dans `AppliCitoyen/.env` et, si nécessaire, créer un fichier `.env.local` pour les réglages propres au poste. Si un exemple d’environnement est fourni, suivre ses instructions. Ne pas inventer le nom des variables de connexion API : reprendre celui utilisé dans le client/adaptateur Symfony du dépôt.

Le prototype en session documenté le 9 décembre ne nécessitait pas de base métier. Pour le parcours intégré, utiliser l’API pédagogique commune. La configuration exacte de l’adaptateur doit correspondre à la version récupérée ; aucune migration de base de données n’est supposée nécessaire sans indication du code.

### 4.2. Dashboard React

```powershell
cd Dashboard
if (Test-Path package-lock.json) {
    npm ci
} else {
    npm install
}

# Copier l'exemple uniquement s'il existe et si aucune configuration locale n'est présente.
if ((Test-Path .env.example) -and -not (Test-Path .env) -and -not (Test-Path .env.local)) {
    Copy-Item .env.example .env
}
cd ..
```

*(Sous macOS / Linux : `cd Dashboard && npm ci && cp -n .env.example .env && cd ..`)*

Contrôler la configuration API dans `Dashboard/.env` (ou `.env.local`) :
- **`VITE_API_CIBLE=http://127.0.0.1:3001`** (**attention : sans `/api` à la fin**, car le proxy Vite de `Dashboard/vite.config.ts` relaie déjà automatiquement `/api/*` vers cette cible ; à l’inverse, `AppliCitoyen/.env` utilise `NOVARIA_API_URL=http://127.0.0.1:3001/api` avec `/api`).
- **`VITE_API_TOKEN=demo-agent`** (profil agent disposant des droits de lecture et de `PATCH`).

### 4.3. Tests Playwright à la racine

```powershell
# Depuis novaria-github, et non depuis Dashboard ou AppliCitoyen.
if (Test-Path package-lock.json) {
    npm ci
} elseif (Test-Path package.json) {
    npm install
} else {
    npm init -y
    npm i -D @playwright/test
}

# À faire une fois par poste (ou si Chromium manque).
npx playwright install chromium
```

Si `@playwright/test` n’est pas déclaré dans le `package.json` racine, l’ajouter avec `npm i -D @playwright/test`, puis prévenir l’équipe pour versionner `package.json` et `package-lock.json`.

## 5. Démarrage du projet : quatre terminaux

Ouvrir quatre terminaux indépendants dans VS Code. Chaque bloc démarre depuis `novaria-github`. Laisser les serveurs ouverts pendant l’utilisation et les tests.

### Terminal 1 — API pédagogique

```powershell
node PFR_Front_Kit_Equipe/api-pedagogique/server.mjs
```

Vérification : [http://127.0.0.1:3001/api/health](http://127.0.0.1:3001/api/health)

Le kit fournit des données fictives en mémoire. Utiliser une seule instance d’API partagée entre les applications citoyenne et agent pour l’essai E-SIG. Si la commande échoue faute de fichier, vérifier que le kit pédagogique a été récupéré à la section 2. Si sa version comporte des dépendances, suivre son propre README.

### Terminal 2 — Application citoyenne Symfony

```powershell
cd AppliCitoyen
php -S 127.0.0.1:8000 -t public
```

- [Créer un signalement](http://127.0.0.1:8000/signalement/creation)
- [Mes signalements](http://127.0.0.1:8000/mes-signalements)

Le serveur PHP intégré est destiné au développement local, pas à la production. Ne pas lancer le serveur depuis la racine du dépôt : le dossier `public/` est celui d’`AppliCitoyen`. **Astuce importante sous Windows :** utiliser `127.0.0.1:8000` (et non `localhost:8000`) garantit l’écoute en IPv4 attendue par `verification/parcours-critique.spec.js` (`CITIZEN = 'http://127.0.0.1:8000'`).

### Terminal 3 — Landing page

```powershell
cd LandingPage
php -S 127.0.0.1:8080 router.php
```

Ouvrir [http://127.0.0.1:8080](http://127.0.0.1:8080). Le script `router.php` permet au serveur PHP intégré de servir les images partagées du dossier `../assets/` tout en conservant l’URL racine `http://127.0.0.1:8080` attendue par Playwright.

### Terminal 4 — Dashboard React

```powershell
cd Dashboard
npm run dev -- --host 127.0.0.1
```

Ouvrir [http://127.0.0.1:5173](http://127.0.0.1:5173) (`-- --host 127.0.0.1` garantit que Vite répond bien sur `127.0.0.1:5173` pour Playwright sous Windows comme sous macOS/Linux). Si le terminal affiche un autre port, libérer le port `5173` ou harmoniser les URL de configuration et celles des tests avant de lancer Playwright.

### Récapitulatif des services

| Service | URL locale |
| --- | --- |
| Landing page | `http://127.0.0.1:8080` |
| Symfony Citizen | `http://127.0.0.1:8000/signalement/creation` |
| Dashboard React | `http://127.0.0.1:5173` |
| API pédagogique | `http://127.0.0.1:3001/api` |
| Santé de l’API | `http://127.0.0.1:3001/api/health` |

> Les URL sont des adresses **locales** : chaque membre lance les services sur son propre poste. Pour la recette, vérifier à l’avance les URL de la landing et du dashboard définies par le scénario Playwright, ainsi que l’origine/port attendus par les clients. Utiliser la même origine Symfony pendant un parcours de session (ne pas alterner entre `localhost` et `127.0.0.1`).

## 6. Application citoyenne – CIT 03

### Fonctionnalités

- Créer un signalement : catégorie, adresse et description obligatoires.
- Validation côté serveur, retour d’erreur explicite et conservation des saisies après un formulaire invalide.
- Accessibilité des erreurs : `aria-invalid`, `aria-describedby` et focus sur le récapitulatif.
- Post/Redirect/Get (PRG) : POST valide puis HTTP 303 vers le suivi ; F5 recharge la page sans renvoyer le POST.
- Protection contre les doubles soumissions avec Stimulus et clé d’idempotence.
- Liste « Mes signalements » : référence, catégorie, statut et accès au suivi ; états normal, vide et erreur.
- Page de suivi : référence, statut, détail et historique ; état introuvable, historique vide et erreur.
- Protection CSRF du formulaire et échappement des données dans Twig.

### Routes de navigation Symfony

| Méthode et route | Réponse observée dans la recette locale CIT 03 |
| --- | --- |
| `GET /signalement/creation` | 200 : formulaire et jetons |
| `POST /signalement/creation` | 422 si invalide ; 303 si valide |
| `GET /mes-signalements` | 200 : liste normale ou vide |
| `GET /mes-signalements?erreur=1` | 503 simulé en environnement `dev` ; « Réessayer » ramène au GET normal |
| `GET /signalement/suivi/{reference}` | 200 si présent ; 404 sinon |
| `GET /signalement/suivi/{reference}?erreur=1` | 503 simulé en `dev` ; « Réessayer » conserve la référence et redemande la page normale |

## 7. API pédagogique, architecture et réel ou simulé

Les routes Symfony de navigation ne sont pas les routes métier de l’API. L’architecture cible sépare les composants d’interface, l’adaptateur et le client API. Le client contacte l’API par le biais de cette couche de communication ; les composants ne doivent pas accéder directement à l’API.

### Jetons de démonstration

| Jeton pédagogique | Rôle |
| --- | --- |
| `demo-citoyen` | Déposer un signalement |
| `demo-agent` | Consulter et traiter les signalements |
| `demo-lecteur` | Consulter les données en lecture seule |

Les jetons fournis par le kit sont fictifs et réservés à l’environnement pédagogique. Pour les appels authentifiés :

```http
Authorization: Bearer <jeton>
```

### Contrat de l’API métier

| Route relative à `/api` | Utilisation prévue |
| --- | --- |
| `GET /signalements` | Liste des signalements |
| `POST /signalements` | Dépôt d’un signalement |
| `GET /signalements/{id}` | Consultation du détail |
| `PATCH /signalements/{id}` | Mise à jour du statut |
| `GET /stats` | Statistiques du dashboard |

Les formes de données, méthodes, statuts et droits doivent être vérifiés avec le kit actuel. Reporter l’état réel, simulé ou à faire dans `docs/contrat-api.yaml`, ainsi que les écarts constatés (`x-ecarts`) selon la trame du kit.

### État d’intégration

- **CIT 03 au 09/12 :** fonctionnement Symfony, réponses HTTP et parcours local réellement testés ; signalements initialement simulés en session et pannes 503 volontairement simulées en `dev`.
- **Recette du 11/12 :** une exécution de trois tests réussis, avec un parcours E-SIG citoyen-agent réussi via l’API pédagogique, a été rapportée et enregistrée dans `docs/preuves/playwright-e-sig.txt`.
- **Recette du 15/12 :** dernière exécution rapportée : quatre tests échoués, dont un scénario du kit homonyme. La cause n’est pas encore identifiée. Le raccordement et les tests ne sont donc pas déclarés validés pour la version actuelle sans nouvelle recette.
- **API pédagogique :** service HTTP local à données fictives ; pas d’API de production ni de persistance métier durable démontrée.

Avant la remise, confirmer chaque route et le statut de son raccordement sur un clone propre de `main`, côté citoyen et agent.

## 8. Configuration et sécurité

- `AppliCitoyen/.env` : valeurs de configuration du projet Symfony ; utiliser `.env.local` pour les valeurs propres au poste. `APP_ENV=dev` est nécessaire pour les simulations de panne documentées.
- `Dashboard/.env.example` et `Dashboard/.env.local` : exemple et configuration locale, lorsqu’ils existent ; adapter les valeurs de connexion API aux variables réellement lues par le code.
- Ne pas versionner de secrets réels, de mots de passe, de jetons privés ni de fichiers d’environnement locaux. Vérifier les fichiers `.gitignore` avant tout commit.
- Ne pas exposer les serveurs locaux sur Internet.

## 9. Tests et recette – CIT 06

Les quatre services doivent être disponibles en même temps pour les scénarios de bout en bout. Ouvrir un cinquième terminal à la racine du dépôt.

### 9.1. Test d’installation Playwright

```powershell
npx playwright test -c verification installation
```

Résultat attendu : `1 passed` (test de la nouvelle version du kit du 09/12). Ce résultat est attendu, mais il doit être constaté sur le poste qui vient d’installer le projet.

Si le téléchargement de Chromium est bloqué et que le kit est configuré pour Edge :

```powershell
$env:PW_NAVIGATEUR = "msedge"
npx playwright test -c verification installation
```

### 9.2. Recette de bout en bout (E-SIG)

```powershell
# Lister les tests détectés sans les exécuter.
npx playwright test -c verification --list

# Commande de recette demandée par le kit.
npx playwright test -c verification

# Afficher le navigateur pendant le scénario critique du projet.
npx playwright test -c verification parcours-critique.spec.js --headed --reporter=list
```

Utiliser `-c verification` pour la configuration du projet. Sans cette option, Playwright peut aussi découvrir les fichiers homonymes dans `PFR_Front_Kit_Equipe/verification/`.

Le parcours E-SIG doit prouver qu’un signalement est créé côté citoyen, retrouvé côté agent (même identifiant/référence), traité jusqu’au statut final attendu, puis que ce changement apparaît côté citoyen via la source commune.

### 9.3. Sauvegarder une preuve de test

```powershell
# Créer le dossier s'il n'existe pas encore.
New-Item -ItemType Directory -Force docs/preuves | Out-Null

# Ne pas écraser la preuve historique du 11 décembre.
$date = Get-Date -Format "yyyy-MM-dd_HHmmss"
npx playwright test -c verification parcours-critique.spec.js --reporter=list 2>&1 | `
    Tee-Object -FilePath "docs/preuves/playwright-$date.txt"

# Consulter les preuves déjà enregistrées.
Get-ChildItem docs/preuves
Get-Content docs/preuves/playwright-e-sig.txt
```

`Tee-Object` affiche la sortie du terminal et l’archive dans un fichier horodaté. La dernière commande de lecture suppose que l’ancienne preuve du 11/12 a été conservée et versionnée. Les fichiers `test-results/` et `playwright-report/` sont des résultats techniques temporaires ; les preuves pertinentes, anonymisées et sélectionnées sont déposées dans `docs/preuves/`.

### 9.4. Tests manuels CIT 03

Ouvrir F12 → Réseau dans le navigateur, activer la persistance du journal, puis effectuer le scénario. Le profiler Symfony (`/_profiler/` en environnement `dev`, lorsqu’il est activé) permet également de contrôler les requêtes.

| Test | Résultat historique / état |
| --- | --- |
| Formulaire invalide, HTTP 422 et conservation des saisies | Confirmé lors de la revue du 09/12 ; capture de l’erreur locale à compléter |
| Focus du récapitulatif et attributs ARIA | Confirmé |
| Formulaire valide : POST 303 puis GET 200 ; F5 sans POST | Confirmé |
| Double clic sous réseau ralenti | Partiel : geste et désactivation du bouton à prouver |
| Clé d’idempotence conservée après 422 | Partiel : égalité observée ; lier la preuve au retour 422 |
| Liste normale/vide, 503 simulé puis 200 | Confirmé |
| Suivi 200, 404, 503 simulé puis 200 | Confirmé |
| Jeton CSRF rendu et non vide | Confirmé côté vue ; test de rejet serveur à compléter |
| Absence de `raw` sur les données citoyennes Twig | Partiel : recherches négatives ; vérifier le périmètre et les exclusions |

Les preuves historiques des 5 et 9 décembre figurent dans les dossiers de recette CIT 03. Centraliser l’ensemble des nouvelles vérifications dans `docs/recette.md`, en indiquant le scénario, la date, le résultat attendu, le résultat obtenu, le statut et le lien vers la preuve.

## 10. Dépannage rapide

| Problème | Action |
| --- | --- |
| `Repository not found` | Vérifier le lien GitHub, le compte connecté et l’invitation d’accès. |
| `php` ou `composer` non reconnu | Vérifier l’installation et le `PATH` puis rouvrir le terminal. |
| `Directory public does not exist` | Se placer dans `AppliCitoyen/` avant `php -S localhost:8000 -t public`. |
| Une URL affiche `ERR_CONNECTION_REFUSED` | Démarrer le service correspondant, vérifier son port et ouvrir son URL manuellement. |
| Port déjà utilisé | Identifier le service déjà démarré ; conserver les ports attendus ou mettre à jour les URL de configuration et des tests de manière cohérente. |
| Dashboard sans données | Tester `/api/health`, vérifier l’URL de l’API, le jeton de démonstration et les erreurs réseau du client / adaptateur. |
| Playwright détecte des tests du kit en double | Utiliser `npx playwright test -c verification --list`, vérifier la configuration et le chemin des tests. |
| Playwright échoue | Lire la première erreur détaillée et `test-results/.../error-context.md` s’il a été généré ; distinguer erreur de connexion, sélecteur, données ou assertion. |

## 11. Versionnement et points restant à valider

Avant envoi à l’équipe :

- Conserver `composer.lock`, `package.json`, `package-lock.json`, le dossier `verification/` adapté et les fichiers de documentation / preuves utiles.
- Ignorer les dossiers générés (`node_modules/`, `vendor/`, `var/`, `test-results/`, `playwright-report/`) et les fichiers d’environnement locaux contenant des secrets ; adapter les règles existantes sans supprimer les exceptions nécessaires au projet.
- Confirmer la présence des fichiers nécessaires dans `main` et vérifier que le kit pédagogique peut être obtenu par tous les membres autorisés.
- Réaliser une installation sur un clone propre du dépôt avec un autre membre de l’équipe, corriger les éventuels écarts du README, et relancer tous les tests.
- Compléter `docs/contrat-api.yaml` et `docs/recette.md` à partir des réponses réellement observées.
- Nadir : confirmer la navigation de la landing et les tests d’accessibilité.
- Marie : compléter les preuves d’idempotence, du double clic, de sécurité et d’accessibilité ; confirmer le raccordement citoyen.
- Ludo : raccordement Dashboard vérifié (`GET /signalements`, `GET /signalements/:id`, `PATCH /signalements/:id`, `GET /stats`, annulation `AbortController`, debounce 300 ms sur `q`, désactivation anti-double-clic `updating`, gestion des conflits `409` et affichage de `computed_at`) — finaliser le dépôt des preuves correspondantes dans `docs/recette.md`.

## 12. Usage de l’IA

ChatGPT a été utilisé comme outil d’accompagnement pour comprendre et résoudre des difficultés Symfony/Twig, adapter certaines portions de code, préparer les tests et rédiger la documentation. 

Les propositions ont été adaptées aux besoins du projet ; les vérifications historiques documentées ont été effectuées dans l’application locale. 