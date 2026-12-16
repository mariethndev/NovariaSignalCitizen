# Fiche d'essais versionnée – Novaria Signal Citizen (BC01)

> Basée sur le modèle officiel du **Chantier 4 (CIT 05 & CIT 06)**.  
> Remplacez tous les champs `<...>` au fur et à mesure de vos tests et déposez vos captures / journaux dans [`docs/preuves/`](./preuves/).

- **Équipe :** MIR Nadir (Landing · CIT 02), THIRION Marie (Symfony/Twig · CIT 03), VOURDON Ludovic (React Dashboard · CIT 04/05)
- **Version testée :** commit `<hash court ex: b49be02>` sur la branche `main`
- **Date de la campagne :** `<JJ/MM/2026>`
- **Testeur(s) :** `<Nom du testeur — privilégier un membre différent de l'auteur du code>`
- **Environnement de test :** Windows `<10/11>` · Node.js `<v22+>` · PHP `<8.3+>` · Navigateur `<Chrome / Edge / Firefox>`
- **Source de données :** API pédagogique locale (`PFR_Front_Kit_Equipe/api-pedagogique/server.mjs` sur `http://127.0.0.1:3001/api`)

---

## 1. Légende des statuts

| Statut | Signification |
| --- | --- |
| **Réussi** | Le résultat attendu est observé de bout en bout avec l'API pédagogique. |
| **Échec** | Le résultat observé diffère de l'attendu : une action corrective est obligatoire. |
| **Simulé** | Réussi, mais appuyé sur une donnée locale / session en dur : à rejouer ou documenter honnêtement. |
| **Bloqué** | Impossible à exécuter (service ou dépendance manquante) : indiquer qui débloque et comment. |

---

## 2. Tableau des essais par périmètre

### A. Landing Page (`LandingPage/` — CIT 02)

| ID | Critère | Parcours / action à jouer | Résultat attendu | Résultat observé | Statut | Preuve (`docs/preuves/...`) | Action corrective |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **E-01** | `CA-01` | Navigation clavier seul (`Tab`, `Shift+Tab`, `Entrée`, `Échap`) sur `http://127.0.0.1:8080` | Focus visible partout ; sur mobile, le menu burger s'ouvre (`aria-expanded="true"`) et `Échap` le referme en rendant le focus au bouton | `<À remplir>` | `<Réussi / Échec>` | `<capture ou vidéo>` | `<Aucune / À préciser>` |
| **E-01b** | `CIT-02` | Chargement dynamique de la FAQ (`data/faq.json`) + test de panne (renommer temporairement `faq.json`) | Les questions s'affichent dans `<details>/<summary>` ; en cas d'erreur, message explicite d'indisponibilité affiché | `<À remplir>` | `<Réussi / Échec>` | `<capture>` | `<Aucune / À préciser>` |
| **E-01c** | `CIT-02` | Clic sur le bouton CTA *« Signaler un problème »* | Redirection vers le formulaire citoyen `http://127.0.0.1:8000/signalement/creation` | `<À remplir>` | `<Réussi / Échec>` | `<capture / Playwright>` | `<Aucune / À préciser>` |

---

### B. Application citoyenne Symfony (`AppliCitoyen/` — CIT 03)

| ID | Critère | Parcours / action à jouer | Résultat attendu | Résultat observé | Statut | Preuve (`docs/preuves/...`) | Action corrective |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **E-02** | `CA-02` | Soumettre le formulaire citoyen invalide (ex. titre de 3 caractères ou champs vides) | Réponse **HTTP 422**, focus sur le récapitulatif d'erreurs, attributs `aria-invalid="true"` / `aria-describedby`, saisies conservées | `<À remplir>` | `<Réussi / Échec>` | `<capture F12 Réseau + DOM>` | `<Aucune / À préciser>` |
| **E-02b** | `CIT-03` | Soumettre un formulaire valide puis appuyer sur `F5` sur la page de suivi (PRG) | `POST` renvoie **HTTP 303** puis `GET 200` sur `/signalement/suivi/SIG-xxx` ; `F5` recharge en `GET` sans renvoyer le `POST` | `<À remplir>` | `<Réussi / Simulé / Échec>` | `<capture F12 Réseau>` | `<Aucune / À préciser>` |
| **E-02c** | `CIT-03` | Double clic rapide sous réseau ralenti (F12 → *Slow 3G*) + vérification de `Idempotency-Key` après une `422` | Bouton désactivé pendant l'envoi, aucun doublon créé ; même clé conservée après correction d'une erreur `422` | `<À remplir>` | `<Réussi / Échec>` | `<capture F12 En-têtes>` | `<Aucune / À préciser>` |
| **E-02d** | `CIT-03` | États d'erreur et cas limites : `/mes-signalements?erreur=1`, `/signalement/suivi/SIG-999`, `/signalement/suivi/SIG-001?erreur=1` | `503` simulé avec bouton *« Réessayer »* fonctionnel (retour `200` sur la même référence) ; `404` propre sur référence inconnue | `<À remplir>` | `<Réussi / Simulé / Échec>` | `<captures>` | `<Aucune / À préciser>` |
| **E-02e** | `CIT-03` | Sécurité : présence du jeton CSRF dans le HTML et absence de filtre `\|raw` sur les saisies citoyennes | Champ `_token` non vide ; caractères `<script>` échappés proprement dans Twig | `<À remplir>` | `<Réussi / Échec>` | `<capture code source>` | `<Aucune / À préciser>` |

---

### C. Dashboard Agents React (`Dashboard/` — CIT 04 & CIT 05)

| ID | Critère | Parcours / action à jouer | Résultat attendu | Résultat observé | Statut | Preuve (`docs/preuves/...`) | Action corrective |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **E-03** | `CA-03` | Sélectionner un signalement *Nouveau* puis cliquer sur *« Passer en En cours »* | Le nouveau statut ne s'affiche qu'**après** la réponse `200` du `PATCH` (zéro faux succès) ; la liste filtrée et les stats sont relues | `<À remplir>` | `<Réussi / Échec>` | `<capture F12 Réseau>` | `<Aucune / À préciser>` |
| **E-03b** | `CIT-05` | **Temporisation (debounce 300 ms)** : taper rapidement `SIG-001` dans la barre de recherche (F12 → Fetch/XHR ouvert) | **1 seule requête** `GET /api/signalements?q=SIG-001` part ~300 ms après la dernière frappe ; les filtres statut/quartier restent instantanés | `<À remplir>` | `<Réussi / Échec>` | `<capture F12 Fetch/XHR>` | `<Aucune / À préciser>` |
| **E-03c** | `CIT-05` | **Annulation (`AbortController`)** : lancer l'API avec `--aleatoire` (ou `?latence=2000`) et cliquer vite sur plusieurs filtres / fiches | Les requêtes précédentes passent en **`(canceled)`** dans F12, aucun faux message d'erreur réseau, seule la dernière réponse s'affiche | `<À remplir>` | `<Réussi / Échec>` | `<capture F12 (canceled)>` | `<Aucune / À préciser>` |
| **E-04** | `CA-04` | **Conflit `409`** : ouvrir le même signalement dans 2 onglets Dashboard ; le passer en *Terminé* dans l'onglet 1, puis cliquer dans l'onglet 2 | Réponse **HTTP 409** : message explicite (*« Transition interdite… »*) affiché en alerte, aucun faux succès | `<À remplir>` | `<Réussi / Échec>` | `<capture des 2 onglets>` | `<Aucune / À préciser>` |
| **E-05** | `CIT-05` | **Panne serveur (`503`)** : ouvrir `http://127.0.0.1:5173/?panne=1` (et tenter un changement de statut sous panne) | Message d'erreur explicite + bouton *« Réessayer »* ; aucun changement de statut affiché à tort | `<À remplir>` | `<Réussi / Échec>` | `<capture ?panne=1>` | `<Aucune / À préciser>` |
| **E-06** | `CIT-05` | **Anti-double-clic** : sous `?latence=2000`, double-cliquer rapidement sur un bouton de transition de statut | Le bouton passe en état désactivé pendant l'envoi (`updating`) et **un seul `PATCH`** apparaît dans l'onglet Réseau | `<À remplir>` | `<Réussi / Échec>` | `<capture F12 Réseau>` | `<Aucune / À préciser>` |
| **E-06b** | `CIT-04` | Onglet **Statistiques** : consulter les compteurs et l'horodatage de calcul | Affichage du total, de la répartition par statut et par quartier, ainsi que de la date/heure `computed_at` | `<À remplir>` | `<Réussi / Échec>` | `<capture onglet Stats>` | `<Aucune / À préciser>` |

---

## 3. Essai critique de bout en bout (`E-SIG` — CIT 06)

> **Objectif :** prouver qu'un même signalement traverse les 3 interfaces via l'API pédagogique commune.

- **Référence du signalement suivi :** `<SIG-xxx>`
- **Commits testés :** Landing `<hash>` · AppliCitoyen `<hash>` · Dashboard `<hash>`
- **Mode d'exécution :** `<Manuel + Automatisé via npx playwright test -c verification parcours-critique.spec.js>`
- **Preuve archivée :** [`docs/preuves/playwright-e-sig.txt`](./preuves/playwright-e-sig.txt) *(+ ajouter votre nouvelle trace horodatée)*

| Étape | Interface | Action réalisée | Résultat attendu | Résultat observé | Statut |
| --- | --- | --- | --- | --- | --- |
| **1** | Landing (`:8080`) | Clic sur *« Signaler un problème »* | Arrivée sur `/signalement/creation` (`:8000`) | `<À remplir>` | `<Réussi / Échec>` |
| **2** | Citoyen (`:8000`) | Envoi à vide, puis envoi valide d'un signalement | `422` avec erreurs accessibles, puis `303` vers `/signalement/suivi/SIG-xxx` (statut *Déposé*) | `<À remplir>` | `<Réussi / Échec>` |
| **3** | Dashboard (`:5173`) | Recherche de `SIG-xxx` → ouverture des détails → passage en *En cours* | `PATCH 200`, statut affiché *En cours* | `<À remplir>` | `<Réussi / Échec>` |
| **4** | Citoyen (`:8000`) | Rafraîchissement (`F5`) de `/signalement/suivi/SIG-xxx` | Statut mis à jour visible côté citoyen (*En cours de traitement*) | `<À remplir>` | `<Réussi / Échec>` |
| **5** | Dashboard (`:5173`) | Passage de `SIG-xxx` en *Terminé* | `PATCH 200`, statut affiché *Terminé*, plus de transition proposée | `<À remplir>` | `<Réussi / Échec>` |
| **6** | Citoyen (`:8000`) | Rafraîchissement du suivi + vérification dans `/mes-signalements` | Statut final *Résolu* affiché sur la fiche et dans la liste citoyenne | `<À remplir>` | `<Réussi / Échec>` |

- **Part réelle vs part simulée sur `E-SIG` :** `<Ex: Appels HTTP, validation, codes de statut, transitions et partage d'état entre Symfony et React réels via l'API locale ; persistance simulée en mémoire dans server.mjs.>`

---

## 4. Test croisé de reprise via le `README.md`

| Équipe / Personne testeuse | Commit cloné | Temps pour lancer les 4 services | Questions posées (= manques du README) | Correction apportée (commit) |
| --- | --- | --- | --- | --- |
| `<Nom équipe / testeur>` | `<hash>` | `<ex: 6 min>` | `<ex: Aucune / oubli de router.php sur LandingPage>` | `<hash ou RAS>` |

---

## 5. Synthèse pour la revue individuelle (Décision · Changement · Essai)

| Membre | Périmètre | Décision technique expliquée | Changement dans le code | Essai démontré |
| --- | --- | --- | --- | --- |
| **MIR Nadir** | Landing (`CIT 02`) | `<À compléter>` | `<LandingPage/main.js, index.html...>` | `<E-01 / E-01b>` |
| **THIRION Marie** | Citoyen (`CIT 03`) | `<Distinguer 200 / 404 / 503...>` | `<SignalementController.php, suivi.html.twig...>` | `<E-02 / E-02d>` |
| **VOURDON Ludovic** | Dashboard (`CIT 04/05`) | `<Debounce 300 ms sur q + AbortController...>` | `<Dashboard/hook/useStatisticsAndSignalement.ts...>` | `<E-03b / E-04 / E-05>` |

---

## 6. Bilan de la recette

- **Réussis :** `<n>` · **Simulés :** `<n>` · **Échecs :** `<n>` · **Bloqués :** `<n>`
- **Limites connues :**
  - Persistance en mémoire uniquement côté `api-pedagogique/server.mjs` (remise à zéro au redémarrage).
  - Images haute résolution dans `assets/` non encore compressées en WebP.
- **Prochaine action prioritaire :** `<Action>` — **Responsable :** `<Qui>` — **Échéance :** `<Quand>` — **Critère de fin :** `<Preuve attendue>`
