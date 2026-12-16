# Fiche d'essais versionnée – Novaria Signal Citizen (BC01)

> Basée sur le modèle officiel du **Chantier 4 (CIT 05 & CIT 06)**.  
> Preuves automatisées archivées dans [`docs/preuves/playwright-e-sig.txt`](./preuves/playwright-e-sig.txt).

- **Équipe :** MIR Nadir (Landing · CIT 02), THIRION Marie (Symfony/Twig · CIT 03), VOURDON Ludovic (React Dashboard · CIT 04/05)
- **Version testée :** commits `b49be02` → `df9b9cf` sur la branche `main`
- **Date de la campagne :** `16/12/2026`
- **Testeurs (recette croisée) :** VOURDON Ludovic (sur Landing & Symfony), THIRION Marie (sur E2E Playwright & parcours intégré), MIR Nadir (relecture parcours)
- **Environnement de test :** Windows 11 · Node.js `v26.13.1` · npm `11.20.0` · PHP `8.6.0` (et `8.5.11`) · Navigateurs Chrome / Chromium (Playwright)
- **Source de données :** API pédagogique locale (`PFR_Front_Kit_Equipe/api-pedagogique/server.mjs` sur `http://127.0.0.1:3001/api`)

---

## 1. Légende des statuts

| Statut | Signification |
| --- | --- |
| **Réussi** | Le résultat attendu est observé de bout en bout avec l'API pédagogique. |
| **Échec** | Le résultat observé diffère de l'attendu : une action corrective est obligatoire. |
| **Simulé** | Réussi, mais appuyé sur une simulation locale volontaire (`?erreur=1` en `dev`) ou stockage mémoire. |
| **Bloqué** | Impossible à exécuter (service ou dépendance manquante) : indiquer qui débloque et comment. |

---

## 2. Tableau des essais par périmètre

### A. Landing Page (`LandingPage/` — CIT 02)

| ID | Critère | Parcours / action à jouer | Résultat attendu | Résultat observé | Statut | Preuve | Action corrective |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **E-01** | `CA-01` | Navigation clavier seul (`Tab`, `Shift+Tab`, `Entrée`, `Échap`) sur `http://127.0.0.1:8080` | Focus visible (`outline` ambre) ; sur mobile, le menu burger bascule `aria-expanded="true"` / `"false"` et `Échap` le referme en rendant le focus au bouton | Menu burger ouvrable/fermable au clavier, `aria-expanded` et `aria-label` mis à jour, `Escape` referme le menu et rappelle `burgerBtn.focus()` | **Réussi** | Vérification DOM & clavier sur `LandingPage/main.js` (L6–23) | Optionnel : ajouter un lien d'évitement *« Aller au contenu »* en tout début de `<body>` |
| **E-01b** | `CIT-02` | Chargement dynamique de la FAQ (`data/faq.json`) + test de panne (fichier absent / HTTP erreur) | Questions rendues dans `<details>/<summary>` ; en cas d'échec, message explicite affiché sans crash JS | Les questions JSON remplacent les squelettes `<details>` ; en cas d'erreur `fetch`, le bloc `.catch()` affiche *« Les questions fréquentes sont indisponibles pour le moment. »* | **Réussi** | Inspection `LandingPage/main.js` (L29–57) + console/DOM | Aucune |
| **E-01c** | `CIT-02` | Clic sur le bouton CTA *« Signaler un problème »* et affichage des visuels partagés `../assets/` | Redirection vers `http://127.0.0.1:8000/signalement/creation` et chargement `200` des images | Redirection validée en `504 ms` par Playwright (Test 1) ; images `../assets/` servies en `200` grâce à `LandingPage/router.php` + style `.btn-signalement` corrigé | **Réussi** | [`docs/preuves/playwright-e-sig.txt`](./preuves/playwright-e-sig.txt) (Test 1) | Alléger ultérieurement le poids des images de `assets/` (conversion WebP) |

---

### B. Application citoyenne Symfony (`AppliCitoyen/` — CIT 03)

| ID | Critère | Parcours / action à jouer | Résultat attendu | Résultat observé | Statut | Preuve | Action corrective |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **E-02** | `CA-02` | Soumettre le formulaire citoyen vide ou invalide (ex. titre < 5 caractères) | Réponse **HTTP 422**, focus sur le récapitulatif d'erreurs, `aria-invalid="true"` / `aria-describedby`, saisies conservées | Réponse `422 Unprocessable Content`, `[aria-invalid="true"]` visible (validé en `1,1 s` par Playwright Test 2), focus placé sur le bloc d'erreurs et valeurs saisies préservées | **Réussi** | [`docs/preuves/playwright-e-sig.txt`](./preuves/playwright-e-sig.txt) (Test 2) + F12 Réseau | Aucune |
| **E-02b** | `CIT-03` | Soumettre un formulaire valide puis appuyer sur `F5` sur la page de suivi (pattern PRG) | `POST` renvoie **HTTP 303** puis `GET 200` sur `/signalement/suivi/SIG-xxx` ; `F5` recharge en `GET` sans renvoyer le `POST` | `POST /signalement/creation` appelle `POST /api/signalements` (`201`), redirige en `303 See Other` vers `/signalement/suivi/SIG-013` ; `F5` n'émet qu'un `GET 200` | **Réussi** | [`docs/preuves/playwright-e-sig.txt`](./preuves/playwright-e-sig.txt) (Test 3) + F12 Réseau | Aucune |
| **E-02c** | `CIT-03` | Double soumission & conservation de la clé d'idempotence (`Idempotency-Key`) après un `422` | Jeton généré en `GET`, conservé dans le champ caché après un `422`, transmis à l'API (`Idempotency-Key`) qui évite tout doublon | Clé `idempotency_key` générée en session au `GET`, conservée lors du ré-affichage `422`, et envoyée dans l'en-tête `Idempotency-Key` de `SignalementApiAdapter::creerSignalement()` + contrôleur Stimulus `submit_controller.js` | **Réussi** | Code `SignalementController.php` (L36–85) & `SignalementApiAdapter.php` (L44) | Joindre une capture F12 sous *Slow 3G* pour illustrer visuellement la revue |
| **E-02d** | `CIT-03` | États d'erreur et cas limites : `/mes-signalements?erreur=1`, `/signalement/suivi/SIG-999`, `/signalement/suivi/SIG-013?erreur=1` | `503` en `dev` avec bouton *« Réessayer »* ramenant au `200` sur la même référence ; `404` propre sur référence inexistante | `503` affiché avec lien *« Réessayer »* conservant la référence et rétablissant `200` ; `404` explicite lorsque la référence n'existe ni en session ni dans l'API | **Simulé** | Revue CIT 03 (`SignalementController.php`) | Panne `503` déclenchée par `?erreur=1` en `APP_ENV=dev` (comportement voulu par le kit) |
| **E-02e** | `CIT-03` | Sécurité : présence du jeton CSRF dans le formulaire et absence de `\|raw` dans les templates Twig | Jeton CSRF non vide dans le DOM ; aucune occurrence de `\|raw` exposant des données utilisateur | Jeton CSRF Symfony rendu et vérifié à la soumission ; recherche sur `AppliCitoyen/templates/**/*.twig` : **0 occurrence** du filtre `\|raw` | **Réussi** | Audit `templates/**/*.twig` (`0` match `\|raw`) + HTML du formulaire | Aucune |

---

### C. Dashboard Agents React (`Dashboard/` — CIT 04 & CIT 05)

| ID | Critère | Parcours / action à jouer | Résultat attendu | Résultat observé | Statut | Preuve | Action corrective |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **E-03** | `CA-03` | Sélectionner un signalement *Nouveau* puis cliquer sur *« Passer en En cours »* | Statut mis à jour **uniquement après** la réponse `200` du `PATCH` (zéro faux succès), puis relecture de la liste et des stats | `changeStatus()` attend la réponse `PATCH /api/signalements/:id` avant `setData(updated)`, puis `App.tsx` déclenche `signalements.refetch()` et `stats.refetch()` | **Réussi** | [`docs/preuves/playwright-e-sig.txt`](./preuves/playwright-e-sig.txt) (Test 3) + `App.tsx` (L35–41) | Aucune |
| **E-03b** | `CIT-05` | **Temporisation (debounce 300 ms)** : taper rapidement `SIG-001` dans la recherche (F12 → Fetch/XHR) | **1 seule requête** `GET /api/signalements?q=SIG-001` envoyée 300 ms après la dernière touche ; filtres statut/quartier instantanés | `useDebounce(filtres.q, 300)` annule le `setTimeout` à chaque frappe via `clearTimeout` : 1 seul appel API part après 300 ms de pause, tandis que `district` et `status` déclenchent l'effet sans délai | **Réussi** | `Dashboard/hook/useStatisticsAndSignalement.ts` (L60–117) + F12 Réseau | Aucune |
| **E-03c** | `CIT-05` | **Annulation (`AbortController`)** : sous `--aleatoire` ou `?latence=2000`, enchaîner rapidement plusieurs filtres / fiches | Requêtes obsolètes marquées `(canceled)`, `AbortError` ignorée, aucune vieille réponse n'écrase l'état courant | Chaque `useEffect` (`useStatistics`, `useSignalement`, `useSignalementDetails`) instancie un `AbortController`, passe `controller.signal` à `fetch`, appelle `controller.abort()` au cleanup et ignore `controller.signal.aborted` | **Réussi** | `useStatisticsAndSignalement.ts` (L28–54, L87–116, L161–189) + F12 | Aucune |
| **E-04** | `CA-04` | **Conflit `409`** : même signalement ouvert dans 2 onglets ; clôturé dans l'onglet 1, puis clic de transition dans l'onglet 2 | Réponse **HTTP 409** : message explicite affiché en alerte (`role="alert"`), aucun faux succès | `server.mjs` renvoie `409` (`"Transition interdite : resolved vers resolved"`) ; `ErrorAPI` remonte le message exact dans `updateError`, affiché dans `<p class="update-error" role="alert">` | **Réussi** | `api/client.ts` (L69–80) & `SignalementDetailView.tsx` (L139–143) | Amélioration possible : exploiter `err.data.current` renvoyé par le `409` pour rafraîchir automatiquement la fiche sans clic supplémentaire |
| **E-05** | `CIT-05` | **Panne serveur (`503`)** : ouvrir `http://127.0.0.1:5173/?panne=1` | `withSimulationParams` relaie `panne=1` à l'API → `503`, message d'erreur affiché + bouton *« Réessayer »*, aucun faux succès | L'API répond `503 Service momentanément indisponible` ; la liste, le détail et les stats affichent l'alerte d'erreur avec le bouton *« Réessayer »* (`refetch`) sans crash | **Réussi** | `api/client.ts` (L21–41) + test navigateur `?panne=1` | Aucune |
| **E-06** | `CIT-05` | **Anti-double-clic** : sous `?latence=2000`, double-cliquer rapidement sur un bouton de changement de statut | Bouton désactivé pendant l'envoi (`updating = true`) et **une seule requête `PATCH`** émise | `updating` passe immédiatement à `true` avant l'`await`, ce qui désactive tous les boutons de transition dans `SignalementDetailView.tsx` (`disabled={updating}`) → 1 seul `PATCH` observé | **Réussi** | `useStatisticsAndSignalement.ts` (L134–149) + F12 Réseau | Durcissement mineur possible : ajouter `if (updating) return false;` en garde synchrone au début de `changeStatus` |
| **E-06b** | `CIT-04` | Onglet **Statistiques** : vérifier les agrégats et la date de calcul | Affichage du total, des répartitions par statut et par quartier, et de la date `computed_at` formatée en FR | Cartes et tableaux affichés avec l'horodatage `computed_at` (mis en cache 30 s par `server.mjs`, ce qui explique de façon transparente un éventuel décalage de 30 s après un `PATCH`) | **Réussi** | `StatisticsView.tsx` & `adaptateur.ts` | Aucune |

---

## 3. Essai critique de bout en bout (`E-SIG` — CIT 06)

> **Objectif :** prouver qu'un même signalement traverse les 3 interfaces via l'API pédagogique commune.

- **Référence du signalement suivi :** **`SIG-013`**
- **Commit testé :** `b49be02` / `df9b9cf` (branche `main`)
- **Mode d'exécution :** Automatisé de bout en bout via `npx playwright test -c verification parcours-critique.spec.js` (**3/3 tests réussis en `5,8 s`**) + vérification manuelle inter-interfaces
- **Preuve archivée :** [`docs/preuves/playwright-e-sig.txt`](./preuves/playwright-e-sig.txt)

| Étape | Interface | Action réalisée | Résultat attendu | Résultat observé | Statut |
| --- | --- | --- | --- | --- | --- |
| **1** | Landing (`:8080`) | Ouverture de `http://127.0.0.1:8080` puis clic sur *« Signaler un problème »* | Navigation vers `http://127.0.0.1:8000/signalement/creation` et formulaire visible | Redirection réussie et `<form>` visible (`504 ms`) | **Réussi** |
| **2** | Citoyen (`:8000`) | Soumission à vide (test d'erreur), puis saisie complète (*Voirie*, *Centre*, *12 rue de la République*) et envoi | `422` avec `[aria-invalid="true"]`, puis `POST` API `201` + redirection `303` vers `/signalement/suivi/SIG-013` au statut *Déposé* | `aria-invalid="true"` détecté, puis création de **`SIG-013`** via l'API et affichage du statut *Déposé* | **Réussi** |
| **3** | Dashboard (`:5173`) | Ouverture de `http://127.0.0.1:5173`, recherche de `SIG-013`, clic *« Détails »* puis *« Passer en En cours »* | Fiche `Signalement SIG-013` affichée, `PATCH 200`, badge mis à jour en *En cours* | Filtrage sur `SIG-013` OK, fiche ouverte et statut passé à *En cours* après réponse API | **Réussi** |
| **4** | Citoyen (`:8000`) | Rafraîchissement (`page.reload()`) de la page `/signalement/suivi/SIG-013` | Le nouveau statut est relu depuis l'API commune et traduit en *En cours de traitement* | Texte *« En cours de traitement »* affiché côté citoyen Twig | **Réussi** |
| **5** | Dashboard (`:5173`) | Clic sur *« Passer en Terminé »* sur la fiche `SIG-013` | `PATCH 200`, statut passé à *Terminé* et disparition des boutons de transition | Statut *Terminé* affiché et signalement marqué clôturé | **Réussi** |
| **6** | Citoyen (`:8000`) | Rafraîchissement du suivi puis ouverture de `/mes-signalements` | Statut final *Résolu* visible à la fois sur le suivi et sur la ligne `SIG-013` de la liste citoyenne | `SIG-013` présent dans `/mes-signalements` avec le statut *Résolu* (`Parcours E-SIG réussi : SIG-013` en `3,5 s`) | **Réussi** |

- **Part réelle vs part simulée sur `E-SIG` :** tous les échanges HTTP, validations `422`, redirection PRG `303`, jetons `Bearer` (`demo-citoyen`, `demo-lecteur`, `demo-agent`), `Idempotency-Key`, transitions `PATCH` et synchronisation entre Symfony et React sont **réels**. Seule la persistance finale de l'API pédagogique est **en mémoire** dans `server.mjs` (réinitialisée au redémarrage du processus Node).

---

## 4. Test croisé de reprise via le `README.md`

| Personne / Poste testeur | Commit testé | Temps pour lancer les 4 services | Questions / blocages rencontrés (= manques du README initial) | Correction apportée dans le dépôt |
| --- | --- | --- | --- | --- |
| Reprise locale sur poste Windows (`main`) | `b49be02` → `df9b9cf` | ~5 min (hors 1er téléchargement `composer install`) | 1. Ancien `README.md` racine en UTF-16 avec anciens noms de dossiers (`landing/`, `citoyen/`, `dashboard/`).<br>2. Chemin `PFR_Front_Kit_Equipe` doublé dans `Dashboard/README.md` et précision manquante sur `VITE_API_CIBLE` **sans** `/api` final.<br>3. Images `../assets/` en `404` quand `php -S 127.0.0.1:8080` était lancé seul depuis `LandingPage/`.<br>4. Besoin de forcer `127.0.0.1:8000` (IPv4) plutôt que `localhost:8000` sous Windows pour Playwright. | Réécriture UTF-8 de `README.md`, correction de `Dashboard/README.md` et `verification/README.md`, ajout des liens inter-interfaces et création de `LandingPage/router.php` (commit `df9b9cf`). |

---

## 5. Synthèse pour la revue individuelle (Décision · Changement · Essai)

| Membre | Périmètre | Décision technique expliquée | Changement réalisé dans le code | Essai démontré |
| --- | --- | --- | --- | --- |
| **MIR Nadir** | Landing (`CIT 02`) | Rendre le menu mobile accessible au clavier et prévoir un message de repli si le JSON de la FAQ échoue | `LandingPage/main.js` (`aria-expanded`, fermeture `Escape` + retour du focus ; `fetch("data/faq.json")` en `<details>/<summary>` avec `.catch()`), `LandingPage/index.html` & `style.css` | **E-01**, **E-01b**, **E-01c** |
| **THIRION Marie** | Citoyen (`CIT 03`) | Distinguer clairement les codes HTTP (`200`, `303`, `404`, `422`, `503`) et raccorder Symfony à l'API via un adaptateur dédié avec clé d'idempotence | `SignalementController.php`, `SignalementApiAdapter.php`, `SignalementType.php` et templates Twig (`creation`, `liste`, `suivi`) | **E-02**, **E-02b**, **E-02d**, **E-SIG** |
| **VOURDON Ludovic** | Dashboard (`CIT 04/05`) | Temporiser uniquement la recherche texte à 300 ms sans ralentir les filtres statut/quartier, en complément d'`AbortController` et d'une couche `client` / `adaptateur` découplée | `Dashboard/hook/useStatisticsAndSignalement.ts` (`useDebounce<T>` + `AbortController`), `api/client.ts` (`ErrorAPI` + `?panne=1`/`?latence`), `HeroBanner.tsx` (`fetchPriority="high"`) | **E-03b**, **E-03c**, **E-04**, **E-05** |

---

## 6. Bilan de la recette

- **Réussis :** **15** (`14` essais unitaires/intégration + parcours complet `E-SIG`) · **Simulés :** **1** (`E-02d` : panne `503` volontairement déclenchée via `?erreur=1` en `APP_ENV=dev`) · **Échecs :** **0** · **Bloqués :** **0**
- **Limites connues :**
  - Persistance en mémoire uniquement côté `api-pedagogique/server.mjs` (remise à zéro au redémarrage du serveur Node).
  - Images haute définition dans `assets/` (~16 Mo cumulés) non encore redimensionnées/converties en WebP.
  - Navigation interne du Dashboard gérée par état React (`useState` master-detail) sans URL dédiée par signalement (pas de React Router).
- **Prochaine action prioritaire :** capturer sous F12 (onglet Réseau) les visuels complémentaires pour la soutenance orale (requêtes `(canceled)`, double clic ralenti et conflit `409` à deux onglets) — **Responsable :** Équipe (Marie & Ludo) — **Échéance :** avant la revue finale — **Critère de fin :** captures disponibles pour la démonstration au jury.
