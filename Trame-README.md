# <Nom du Projet>

> <Pitch en 1 à 2 phrases : à qui s'adresse l'application, quel problème elle résout, et quelles sont ses briques principales.>

**Équipe / Auteur(s) :** <Prénoms / Noms>  
**Contexte :** <Formation / Client / Projet personnel> · **Dernière mise à jour :** <JJ/MM/AAAA>

---

## Sommaire

1. [Aperçu et architecture du dépôt](#1-aperçu-et-architecture-du-dépôt)
2. [Prérequis et versions](#2-prérequis-et-versions)
3. [Ports et adresses locales](#3-ports-et-adresses-locales)
4. [Installation pas à pas](#4-installation-pas-à-pas)
5. [Variables d'environnement et sécurité](#5-variables-denvironnement-et-sécurité)
6. [Lancement en développement](#6-lancement-en-développement)
7. [Fonctionnalités et état d'avancement (Réel / Simulé)](#7-fonctionnalités-et-état-davancement-réel--simulé)
8. [Tests et vérification](#8-tests-et-vérification)
9. [Dépannage rapide (FAQ erreurs fréquentes)](#9-dépannage-rapide-faq-erreurs-fréquentes)
10. [Limites connues et prochaines étapes](#10-limites-connues-et-prochaines-étapes)

---

## 1. Aperçu et architecture du dépôt

| Brique | Dossier | Stack technique | Rôle | État |
| --- | --- | --- | --- | --- |
| Front-end | `<frontend/>` | `<React / TypeScript / Vite>` | `<Interface utilisateur>` | `<Fonctionnel / En cours>` |
| Back-end / API | `<backend/>` | `<Symfony / Node / Express>` | `<API REST / Métier>` | `<Fonctionnel / Simulé>` |
| Documentation & Tests | `<docs/>`, `<tests/>` | `<OpenAPI / Playwright>` | `<Contrat API & recette E2E>` | `<Complété>` |

```text
<nom-du-depot>/
├── <frontend>/          # Application cliente
├── <backend>/           # Serveur / API
├── docs/                # Contrat d'API, schémas, dossier de recette
├── .gitignore           # Fichiers exclus du versionnement
└── README.md            # Point d'entrée de la documentation
```

---

## 2. Prérequis et versions

| Outil | Version minimale | Vérification |
| --- | --- | --- |
| Git | 2.x | `git --version` |
| Node.js / npm | `<20+ / 10+>` | `node -v` / `npm -v` |
| `<PHP / Python / Docker>` | `<8.3+>` | `<php -v>` |

---

## 3. Ports et adresses locales

| Service | Port | URL locale | Vérification rapide |
| --- | --- | --- | --- |
| API / Back-end | `<3001>` | `http://127.0.0.1:<3001>` | `http://127.0.0.1:<3001>/api/health` |
| Front-end | `<5173>` | `http://127.0.0.1:<5173>` | Page d'accueil affichée |

---

## 4. Installation pas à pas

```bash
# 1. Cloner le dépôt
git clone <https://github.com/utilisateur/depot.git>
cd <depot>

# 2. Installer les dépendances back-end
cd <backend>
<composer install / npm install>
cd ..

# 3. Installer les dépendances front-end
cd <frontend>
npm install
cd ..
```

---

## 5. Variables d'environnement et sécurité

Copiez le fichier modèle `.env.example` avant le premier lancement :

**Sous Windows (PowerShell) :**
```powershell
Copy-Item <frontend>/.env.example <frontend>/.env
```

**Sous macOS / Linux (Bash) :**
```bash
cp <frontend>/.env.example <frontend>/.env
```

| Variable | Valeur d'exemple | Description |
| --- | --- | --- |
| `<VITE_API_URL>` | `http://127.0.0.1:3001` | URL de base de l'API (**sans** slash final) |
| `<API_TOKEN>` | `<jeton-de-demo>` | Jeton de démonstration local (jamais un vrai secret) |

> **Sécurité :** aucun mot de passe, clé privée ou jeton réel ne doit être commité. Les fichiers `.env` et `.env.local` sont listés dans `.gitignore`.

---

## 6. Lancement en développement

Ouvrez un terminal par service depuis la racine du projet :

### Terminal 1 — Back-end / API
```bash
cd <backend>
<commande de démarrage ex: php -S 127.0.0.1:8000 -t public>
```

### Terminal 2 — Front-end
```bash
cd <frontend>
npm run dev
```

---

## 7. Fonctionnalités et état d'avancement (Réel / Simulé)

| Fonctionnalité / Route | État (`Réel` / `Simulé` / `À faire`) | Détails techniques |
| --- | --- | --- |
| `<GET /api/items>` | `<Réel>` | `<Filtres, pagination, debounce 300 ms>` |
| `<POST /api/items>` | `<Réel>` | `<Validation serveur 422, protection CSRF / Idempotence>` |
| `<Authentification>` | `<Simulé>` | `<Jetons de démonstration en mémoire>` |

---

## 8. Tests et vérification

```bash
# Tests unitaires / build de vérification
<npm run build / vendor/bin/phpunit>

# Tests de bout en bout (les serveurs doivent tourner)
<npx playwright test>
```

---

## 9. Dépannage rapide (FAQ erreurs fréquentes)

| Symptôme / Erreur | Cause probable | Solution |
| --- | --- | --- |
| `ERR_CONNECTION_REFUSED` | Le serveur cible n'est pas démarré ou écoute en IPv6 uniquement | Vérifier le terminal du serveur et utiliser `127.0.0.1` plutôt que `localhost` |
| `401 Unauthorized` | `.env` manquant ou serveur front non relancé après création du `.env` | Copier `.env.example` en `.env` puis relancer `npm run dev` |
| Port déjà utilisé (`EADDRINUSE`) | Une ancienne instance tourne encore | Fermer l'ancien terminal ou libérer le port |

---

## 10. Limites connues et prochaines étapes

| Limite actuelle | Impact | Piste d'évolution |
| --- | --- | --- |
| `<Données en mémoire / session>` | `<Réinitialisées au redémarrage>` | `<Brancher une base PostgreSQL / MySQL>` |
| `<Images haute définition non compressées>` | `<Poids initial élevé>` | `<Conversion WebP et redimensionnement>` |
