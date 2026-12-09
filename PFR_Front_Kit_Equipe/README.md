# Kit équipe – PFR Front Novaria Signal (Citizen BC01)

Ce kit n'est **pas** un projet de départ : il ne contient aucun code d'application.
Votre produit se construit dans **le dépôt Git de votre équipe**. Le kit fournit seulement
des outils et des trames à copier dans ce dépôt.

| Élément | À quoi il sert | Où le copier dans votre dépôt |
|---|---|---|
| `fiches-chantier/` | les 4 chantiers des séances du 2 et du 9 décembre | `docs/chantiers/` |
| `contrat/contrat-api-exemple.yaml` | documenter les routes de l'API pédagogique : rôles, statuts, payloads, erreurs ; marquer Réel / Simulé | `docs/contrat-api.yaml` |
| `modeles/parcours.md` | publics, parcours, matrice des 4 états, critères CA-xx (Chantier 1) | `docs/parcours.md` |
| `modeles/recette.md` | fiche d'essais versionnée reliée aux CA-xx (Chantier 4) | `docs/recette.md` |
| `modeles/README-modele.md` | versions, ports, commandes, Réel/Simulé, test de reprise | `README.md` |
| `modeles/.env.example` | variables d'exemple, zéro secret | `citoyen/.env.example`, `dashboard/.env.example` |
| `modeles/gitignore-exemple` | ce qui ne doit jamais être versionné | à fusionner dans `.gitignore` |
| `api-pedagogique/` | l'API pédagogique : serveur Node.js local qui alimente vos écrans | à lancer depuis le kit, **ne pas** copier dans `src/` |
| `verification/` | exemple facultatif Playwright + audit axe (CIT 06) | `verification/` |

## Calendrier

| Quand | Chantier | Missions |
|---|---|---|
| 2 déc. matin | 1 – Parcours et contrat d'interface | CIT 01 |
| 2 déc. après-midi | 2 – Landing réelle et entrée vers l'app citoyenne | CIT 02, amorce CIT 03 |
| 3 → 8 déc. | Autonomie : livrables poussés **avant le 9 déc. 9 h** (voir fiche 2) | CIT 02, 03, 04 |
| 9 déc. matin | 3 – Dashboard en couches et revue Symfony/Twig | CIT 03, CIT 04 |
| 9 déc. après-midi | 4 – Fiabilisation et recette de bout en bout | CIT 05, CIT 06 |

Référence technique : *Guide Étudiant – Architecture et Chantiers PFR Front* (patrons de code commentés).
