import { test, expect } from '@playwright/test';
import path from 'path';

test('puede crear retratos animados', async ({ page }) => {
    await page.goto('/workspace/portrait-animation');
    
    const leftImageFilePath = './fixtures/hedgehog.jpg';
    const rightImageFilePath = './fixtures/test_video.mp4';
    
    await page.getByTestId('portrait-image-input').setInputFiles(path.join(__dirname, leftImageFilePath));
    await page.getByTestId('driving-video-input').setInputFiles(path.join(__dirname, rightImageFilePath));
    
    await page.getByTestId('generate-button').click();
    await expect(page.getByText('Resultado de la Animación')).toBeVisible();
    await page.getByTestId("filename-input").click({timeout: 100000});
    await page.getByTestId("filename-input").fill('retrato');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Descargar archivo' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('retrato.mp4');
});
