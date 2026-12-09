# Novaria Signal – Citizen (BC01) · Équipe <nom>

> Modèle de README à copier à la racine de votre dépôt. Remplacez tout ce qui est entre `< >`.
> **Test de reprise du 9 décembre :** une autre équipe doit pouvoir cloner, installer et lancer
> vos trois interfaces **avec ce seul fichier**, sans vous poser de question.

## 1. Ce que contient ce dépôt

| Interface | Dossier | Mission | État au <date> |
|---|---|---|---|
| Landing page native | `landing/` | CIT 02 | <Réel / partiel / à faire> |
| Vues citoyennes Twig et Symfony UX (dans l'application Symfony) | `citoyen/templates/`, `citoyen/assets/` | CIT 03 | <…> |
| Dashboard agents React | `dashboard/` | CIT 04, CIT 05 | <…> |
| Documentation (parcours, contrat, recette) | `docs/` | CIT 01, CIT 06 | <…> |

## 2. Versions requises pour lancer nos interfaces

L'API pédagogique est fournie par le kit : indiquez seulement comment la lancer (voir §5) pour tester vos interfaces.

| Outil | Version | Vérifier avec |
|---|---|---|
| PHP | <8.3.x> | `php -v` |
| Composer | <2.x> | `composer -V` |
| Symfony CLI (facultatif) | <5.x> | `symfony -V` |
| Node.js | <22.x> | `node -v` |
| npm | <10.x> | `npm -v` |

## 3. Ports utilisés

| Service | Port | Qui le fournit |
|---|---|---|
| Landing | <8080> | nous |
| Application citoyenne Symfony | <8000> | nous |
| Dashboard React (Vite) | <5173> | nous |
| API pédagogique (`api-pedagogique`) | 3001 | kit PFR, voir §6 |

## 4. Installation

```bash
git clone <url>
cd <dépôt>
cp dashboard/.env.example dashboard/.env.local
cd citoyen && composer install && cd ..
cd dashboard && npm install && cd ..
```

## 5. Lancement

```bash
# Terminal 1 – application citoyenne
cd citoyen && symfony serve --port=8000      # ou : php -S 127.0.0.1:8000 -t public
# Terminal 2 – dashboard
cd dashboard && npm run dev
# Terminal 3 – API pédagogique, depuis le kit : node api-pedagogique/server.mjs
```

Comptes et jetons de test : <où les trouver – jamais de mot de passe réel dans le dépôt>.

## 6. Réel ou simulé ? (Citizen ↔ API)

| Route du contrat (`docs/contrat-api.yaml`) | État | Depuis le | Remarque |
|---|---|---|---|
| `GET /signalements` | <Réel (API pédagogique) / Simulé (donnée en dur)> | <date> | <écart absorbé par l'adaptateur…> |
| `GET /signalements/{id}` | <…> | | |
| `PATCH /signalements/{id}` | <…> | | |
| `GET /stats` | <…> | | |

Changer d'API (autre port, autre serveur) : modifier `VITE_API_CIBLE` dans `dashboard/.env.local` puis relancer Vite.
Aucun composant n'est modifié : seuls le client et l'adaptateur connaissent l'API.

## 7. Variables d'environnement

Voir `.env.example` de chaque dossier. **Aucun secret n'est versionné** : `.env.local` est dans `.gitignore`.

## 8. Recette

- Fiche d'essais : `docs/recette.md` (commit testé, statut Réussi / Échec / Simulé / Bloqué, preuve).
- Vérification automatisée (facultative) : `npx playwright test` – voir `verification/`.

## 9. Limites connues et prochaines actions

| Limite | Impact | Action prévue | Qui | Pour quand |
|---|---|---|---|---|
| <…> | | | | |

## 10. Usage de l'IA

<Ce que vous avez fait avec une IA, pour quoi, et comment vous l'avez vérifié – selon la consigne du formateur.>
