import { test, expect } from '@playwright/test';

test.describe('Usuario que está en la página principal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/home');
  });

  test('puede ir al about y volver', async ({ page }) => {
    await page.getByTestId('home-about-button').click();
    await expect(page).toHaveURL('/about');
    await expect(page.getByTestId('about-component')).toBeVisible();
  });

  test('puede ir al espacio de trabajo', async ({ page }) => {
    await page.getByTestId('home-start-button').click();
    await expect(page).toHaveURL('/workspace');
    await expect(page.getByTestId('workspace-welcome-title')).toBeVisible();
  });

  test.describe('Usuario puede aceeder a las secciones informativas', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByTestId('home-features-button').click();
      await expect(page).toHaveURL('/home#features');
      await expect(page.getByTestId('features-section')).toBeVisible();
    });

    test('puede informarse sobre generación de stickers y acceder a la funcionalidad a través de la sección', async ({ page }) => {
      await page.getByRole('button', { name: 'Generación de stickers' }).click();
      await expect(page.getByRole('heading', { name: 'Generación de stickers', level: 2 })).toBeVisible();
      await page.getByRole('link', { name: '¡Quiero probar!' }).click();
      await expect(page).toHaveURL('/workspace/stickers');
    });

    test('puede informarse sobre estereoscopía y acceder a la funcionalidad a través de la sección', async ({ page }) => {
      await page.getByRole('button', { name: 'Estereoscopía' }).click();
      await expect(page.getByRole('heading', { name: 'Estereoscopía', level: 2 })).toBeVisible();
      await page.getByRole('link', { name: '¡Quiero probar!' }).click();
      await expect(page).toHaveURL('/workspace/stereoscopy');
      await expect(page.getByRole('heading', { name: 'Imagen izquierda', level: 3 })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Imagen derecha', level: 3 })).toBeVisible();
    });

    test('puede informarse sobre animación de retratos y acceder a la funcionalidad a través de la sección', async ({ page }) => {
      await page.getByRole('button', { name: 'Animación de retratos' }).click();
      await expect(page.getByRole('heading', { name: 'Animación de retratos', level: 2 })).toBeVisible();
      await page.getByRole('link', { name: '¡Quiero probar!' }).click();
      await expect(page).toHaveURL('/workspace/portrait-animation');
      await expect(page.getByRole('heading', { name: 'Imagen original', level: 3 })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Video con animación', level: 3 })).toBeVisible();
    });

    test('puede informarse sobre Neural Style Transfer y acceder a la funcionalidad a través de la sección', async ({ page }) => {
      await page.getByRole('button', { name: 'Neural Style Transfer' }).click();
      await expect(page.getByRole('heading', { name: 'Neural Style Transfer', level: 2 })).toBeVisible();
      await page.getByRole('link', { name: '¡Quiero probar!' }).click();
      await expect(page).toHaveURL('/workspace/nst');
      await expect(page.getByRole('heading', { name: 'Imagen con contenido', level: 3 })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Imagen con estilo', level: 3 })).toBeVisible();
    });
  });
});


// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
