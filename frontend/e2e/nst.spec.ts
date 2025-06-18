import { test, expect } from '@playwright/test';
import path from 'path';

test('puede aplicar Neural Style Transfer', async ({ page }) => {
    await page.goto('/workspace/nst');
    
    const leftImageFilePath = './fixtures/hedgehog.jpg';
    const rightImageFilePath = './fixtures/style-image.jpg';
    
    await page.getByTestId('content-image-input').setInputFiles(path.join(__dirname, leftImageFilePath));
    await page.getByTestId('style-image-input').setInputFiles(path.join(__dirname, rightImageFilePath));
    
    await page.getByTestId('generate-button').click();
    await expect(page.getByText('Resultado NST')).toBeVisible();
    await page.getByTestId("filename-input").click({timeout: 100000});
    await page.getByTestId("filename-input").fill('nst');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Descargar archivo' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('nst');
});
