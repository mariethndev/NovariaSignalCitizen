# Vérification automatisée (facultative) – CIT 06

Objectif : montrer qu'une preuve de recette peut être **rejouée** par n'importe qui, à chaque commit,
sans alourdir le projet. Deux outils au choix, 15 minutes d'installation maximum.

## 1. Un parcours critique avec Playwright (≈ 25 lignes)

`parcours-critique.spec.js` rejoue le trajet le plus important du produit : dépôt citoyen →
erreur accessible → envoi valide → traitement agent. Adaptez les libellés (`getByLabel`, `getByRole`)
à vos écrans : si un sélecteur par rôle ou par libellé ne trouve pas votre champ, c'est souvent
le signe que le champ n'a pas de libellé accessible.

```bash
npm i -D @playwright/test
npx playwright install chromium
LANDING_URL=http://127.0.0.1:8080 DASHBOARD_URL=http://127.0.0.1:5173 npx playwright test verification/
```

Sous Windows PowerShell : `$env:LANDING_URL="http://127.0.0.1:8080"; npx playwright test verification/`

Dans la fiche de recette, notez l'essai **E-SIG** avec la sortie du terminal comme preuve, et le statut
**Simulé** si une étape affichait une donnée en dur.

## 2. Un audit d'accessibilité en une commande

```bash
npx @axe-core/cli http://127.0.0.1:8080 --exit          # landing
npx @axe-core/cli http://127.0.0.1:8000/signalements/nouveau --exit
```

`--exit` renvoie un code d'erreur s'il reste des violations : la commande peut donc devenir une étape
de CI plus tard. Un audit automatique trouve environ un tiers des problèmes : il **complète** le test
clavier et lecteur d'écran de la fiche de recette, il ne le remplace pas.
