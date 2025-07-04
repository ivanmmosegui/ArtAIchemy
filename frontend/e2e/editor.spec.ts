import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('Usuario que está en el editor de fotos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/workspace/editor');
    
    const filePath = './fixtures/hedgehog.jpg';
    await page.getByTestId('editor-image-input').setInputFiles(path.join(__dirname, filePath));
    
    await expect(page.getByTestId('editor-image-container')).toBeVisible();
    await expect(page.getByTestId('editor-accordion')).toBeVisible();
  });

  test('puede editar una imagen aplicando filtros y descargarla', async ({ page }) => {
    await page.getByTestId('filters-accordion-header').click();
    await expect(page.getByTestId('grayscale-filter-button')).toBeVisible();
    await page.getByTestId('grayscale-filter-button').click();
    
    await expect(page.getByRole('progressbar')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('progressbar')).not.toBeVisible({ timeout: 60000 });
    
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('imagen-editada.jpg');
  });

  test('puede quitar el fondo, reiniciar y establecer un color de fondo', async ({ page }) => {
    await page.getByTestId('background-accordion-header').click();
    await expect(page.getByTestId('remove-background-button')).toBeVisible();
    await page.getByTestId('remove-background-button').click();
    
    await expect(page.getByRole('progressbar')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('progressbar')).not.toBeVisible({ timeout: 60000 });
    
    await expect(page.getByTestId('reset-button')).toBeEnabled();
    await page.getByTestId('reset-button').click();
    await expect(page.getByTestId('reset-button')).toBeDisabled();
    
    await page.getByTestId('change-background-color-button').click();
    
    await expect(page.getByTestId('apply-color-button')).toBeVisible({ timeout: 5000 });
    await page.getByTestId('apply-color-button').click();
    
    await expect(page.getByRole('progressbar')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('progressbar')).not.toBeVisible({ timeout: 60000 });

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('imagen-editada.jpg');
  });

  test('puede aplicar aumento de resolución x3', async ({ page }) => {
    await page.getByTestId('enhancement-accordion-header').click();
    await expect(page.getByTestId('upscaling-checkbox')).toBeVisible();
    await page.getByTestId('upscaling-checkbox').click();
    
    await page.getByTestId('scale-selector').getByRole('button', { name: 'x3' }).click();
    
    await page.getByTestId('download-button').click();
    await expect(page.getByRole('progressbar')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('progressbar')).not.toBeVisible({ timeout: 60000 });
    
    await expect(page.getByTestId('download-button')).toContainText('Procesando...');
    
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('imagen-editada.jpg');
  });

  test('puede seleccionar un filtro preestablecido', async ({ page }) => {
    await page.getByTestId('filters-accordion-header').click();
    await expect(page.getByTestId('preset-filters-button')).toBeVisible();
    
    await page.getByTestId('preset-filters-button').click();
    
    await expect(page.getByTestId('preset-filter-button-1')).toBeVisible({ timeout: 5000 });
    await page.getByTestId('preset-filter-button-1').click();
    await expect(page.getByRole('progressbar')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('progressbar')).not.toBeVisible({ timeout: 60000 });
    
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('imagen-editada.jpg');
  });
});