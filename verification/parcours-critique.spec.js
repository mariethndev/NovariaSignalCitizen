import { test, expect } from '@playwright/test';

const LANDING = 'http://127.0.0.1:8080';
const CITIZEN = 'http://127.0.0.1:8000';
const DASHBOARD = 'http://127.0.0.1:5173';

// TEST 1 : Navigation vers Symfony
test('Accéder au formulaire citoyen', async ({ page }) => {

    await page.goto(LANDING, {
        waitUntil: 'domcontentloaded'
    });

    await page.getByRole('link', {
        name: 'Signaler un problème'
    }).first().click();

    await expect(page).toHaveURL(/signalement\/creation/);

    await expect(page.locator('form')).toBeVisible();

});

// TEST 2 : Validation du formulaire vide
test('Vérifier la validation du formulaire vide', async ({ page }) => {

    await page.goto(`${CITIZEN}/signalement/creation`);

    await page.getByRole('button', {
        name: /envoyer/i
    }).click();

    await expect(
        page.locator('[aria-invalid="true"]').first()
    ).toBeVisible();

});

// TEST 3 : Parcours critique complet E-SIG
test('E-SIG : du dépôt citoyen à la résolution', async ({
    page,
    context
}) => {

    test.setTimeout(90000);

    // 1. Accéder à la landing
    await page.goto(LANDING, {
        waitUntil: 'domcontentloaded'
    });

    // 2. Accéder au formulaire Symfony
    await page.getByRole('link', {
        name: 'Signaler un problème'
    }).first().click();

    await expect(page).toHaveURL(/signalement\/creation/);

    // 3. Tester un formulaire invalide
    await page.getByRole('button', {
        name: /envoyer/i
    }).click();

    await expect(
        page.locator('[aria-invalid="true"]').first()
    ).toBeVisible();

    // 4. Préparer un titre unique
    const titre = `Essai Playwright ${Date.now()}`;

    // 5. Remplir le formulaire
    await page.getByLabel('Titre du signalement')
        .fill(titre);

    await page.getByLabel('Catégorie du problème')
        .selectOption('voirie');

    await page.getByLabel('Quartier du problème')
        .selectOption('Centre');

    await page.getByLabel('Adresse du problème')
        .fill('12 rue de la République');

    await page.getByLabel('Description du problème')
        .fill('Un nid-de-poule dangereux est présent sur la chaussée.');

    // 6. Déposer le signalement
    await page.getByRole('button', {
        name: /envoyer/i
    }).click();

    // 7. Récupérer la référence retournée par l'API
    await expect(page).toHaveURL(/signalement\/suivi\/SIG-\d+/);

    const reference = page.url().match(/SIG-\d+/)[0];

    console.log('Référence créée :', reference);

    await expect(
        page.getByText('Déposé', { exact: true }).first()
    ).toBeVisible();

    // 8. Ouvrir le Dashboard React
    const agent = await context.newPage();

    await agent.goto(DASHBOARD);

    // 9. Rechercher le signalement
    await agent.getByPlaceholder(/rechercher/i)
        .fill(reference);

    await expect(
        agent.getByText(titre, { exact: true }).first()
    ).toBeVisible();

    // 10. Consulter les détails
    await expect(
        agent.getByRole('button', { name: 'Détails' })
    ).toHaveCount(1);

    await agent.getByRole('button', {
        name: 'Détails'
    }).click();

    await expect(
        agent.getByText(`Signalement ${reference}`)
    ).toBeVisible();

    // 11. Prendre en charge le signalement
    await agent.getByRole('button', {
        name: /passer en.*en cours/i
    }).click();

    await expect(
        agent.getByText('En cours', { exact: true }).first()
    ).toBeVisible();

    // 12. Vérifier la synchronisation citoyenne
    await page.reload();

    await expect(
        page.getByText('En cours de traitement', {
            exact: true
        }).first()
    ).toBeVisible();

    // 13. Terminer le signalement dans React
    await agent.getByRole('button', {
        name: /passer en.*terminé/i
    }).click();

    await expect(
        agent.getByText('Terminé', { exact: true }).first()
    ).toBeVisible();

    // 14. Vérifier le statut final dans Twig
    await page.reload();

    await expect(
        page.getByText('Résolu', { exact: true }).first()
    ).toBeVisible();

    // 15. Vérifier la liste citoyenne
    await page.goto(`${CITIZEN}/mes-signalements`);

    await expect(
        page.getByText(reference, { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText('Résolu', { exact: true }).first()
    ).toBeVisible();

    console.log(`Parcours E-SIG réussi : ${reference}`);

});