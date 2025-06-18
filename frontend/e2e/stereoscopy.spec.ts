import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('Usuario que está en la funcionalidad de estereoscopía', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/workspace/stereoscopy');
    
    const leftImageFilePath = './fixtures/left-stereo.jpg';
    const rightImageFilePath = './fixtures/right-stereo.jpg';
    
    await page.getByTestId('stereo-left-image-input').setInputFiles(path.join(__dirname, leftImageFilePath));
    await page.getByTestId('stereo-right-image-input').setInputFiles(path.join(__dirname, rightImageFilePath));
    
    await page.getByTestId('next-button').click();
  });

  test('puede crear estereoscopía lado a lado', async ({ page }) => {
    await page.getByLabel('Tipo de archivo').click();
    await page.getByRole('option', { name: 'Lado a lado' }).waitFor({ state: 'visible' });
    await page.waitForTimeout(50);
    await page.getByRole('option', { name: 'Lado a lado' }).click();
    await page.getByTestId('step1-next-button').click();

    await page.getByLabel('Colocación').click();
    await page.getByRole('option', { name: 'Paralelo' }).waitFor({ state: 'visible' });
    await page.waitForTimeout(50);
    await page.getByRole('option', { name: 'Paralelo' }).click();
    await page.getByTestId('step2-next-button').click();

    await page.getByRole('button', { name: 'JPG' }).click();
    await page.getByTestId('generate-button').click();

    await expect(page.getByText('Estereograma generado')).toBeVisible();
    await page.getByPlaceholder('Nombre del archivo').click();
    await page.getByPlaceholder('Nombre del archivo').fill('ladoalado');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Descargar archivo' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('ladoalado.jpg');
  });

  test('puede crear anaglifos', async ({ page }) => {
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Anaglifo' }).waitFor({ state: 'visible' });
    await page.waitForTimeout(50);
    await page.getByRole('option', { name: 'Anaglifo' }).click();
    await page.getByTestId('step1-next-button').click();

    await page.getByLabel('Método').click();
    await page.getByRole('option', { name: 'Wimmer' }).waitFor({ state: 'visible' });
    await page.waitForTimeout(50);
    await page.getByRole('option', { name: 'Wimmer' }).click();
    await page.getByLabel('Esquema de color').click();
    await page.getByRole('option', { name: 'Rojo-Cian' }).waitFor({ state: 'visible' });
    await page.waitForTimeout(150);
    await page.getByRole('option', { name: 'Rojo-Cian' }).click();
    await page.getByTestId('step2-next-button').click();

    await page.getByRole('button', { name: 'JPG' }).click();
    await page.getByTestId('generate-button').click();

    await expect(page.getByText('Estereograma generado')).toBeVisible();
    await page.getByPlaceholder('Nombre del archivo').click();
    await page.getByPlaceholder('Nombre del archivo').fill('anaglifo');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Descargar archivo' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('anaglifo.jpg');
  });

  test('puede crear wiggly-gifs', async ({ page }) => {
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Wiggly GIF' }).waitFor({ state: 'visible' });
    await page.waitForTimeout(50);
    await page.getByRole('option', { name: 'Wiggly GIF' }).click();
    await page.getByTestId('step1-next-button').click();

    await page.getByLabel('Duración (ms)').fill('100');
    await page.getByTestId('step2-next-button').click();

    await page.getByTestId('generate-button').click();

    await expect(page.getByText('Estereograma generado')).toBeVisible();
    await page.getByPlaceholder('Nombre del archivo').click();
    await page.getByPlaceholder('Nombre del archivo').fill('wiggly');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Descargar archivo' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('wiggly.gif');
  });
});
