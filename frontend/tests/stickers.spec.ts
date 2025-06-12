import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('Usuario que está en la funcionalidad de stickers', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/workspace/stickers');
    const filePath = './fixtures/hedgehog.jpg';
    await page.getByTestId('file-input').setInputFiles(path.join(__dirname, filePath));
    await expect(page.getByTestId('canvas')).toBeVisible();
    await expect(page.getByTestId('generate-stickers-button')).toBeVisible();
  });

  test('puede crear stickers mediante el dibujado de puntos', async ({ page }) => {
    await page.locator('canvas').nth(1).click({
      button: 'right',
      position: {
        x: 136,
        y: 121
      }
    });
    await page.locator('canvas').nth(1).click({
      position: {
        x: 339,
        y: 248
      }
    });
    await page.getByTestId('generate-stickers-button').click();
    await expect(page.getByText('Stickers generados')).toBeVisible();
    await page.getByRole('textbox', { name: 'Nombre del archivo' }).click({timeout: 60000});
    await page.getByRole('textbox', { name: 'Nombre del archivo' }).fill('hola');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Descargar archivo' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('hola.png');
  });

  test('puede crear stickers mediante el dibujado de cajas', async ({ page }) => {
    
    await page.locator('[id="\\31 "] button').click();
    const canvas = page.locator('canvas').nth(1);
  
    // Get canvas bounding box for accurate positioning
    const canvasBox = await canvas.boundingBox();

    const canvasWidth = canvasBox!.width;
    const canvasHeight = canvasBox!.height;

    const startX = canvasBox!.x + (canvasWidth * 0.2);
    const startY = canvasBox!.y + (canvasHeight * 0.30);

    const endX = canvasBox!.x + (canvasWidth * 0.6);
    const endY = canvasBox!.y + (canvasHeight * 0.85);
    
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(endX, endY);
    await page.mouse.up();

    await page.getByTestId('generate-stickers-button').click();
    await expect(page.getByText('Stickers generados')).toBeVisible();
    await page.getByRole('textbox', { name: 'Nombre del archivo' }).click({timeout: 60000});
    await page.getByRole('textbox', { name: 'Nombre del archivo' }).fill('hola');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Descargar archivo' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('hola.png');
  });
});
