import { test, expect } from '@playwright/test';

test('puede crear retratos animados', async ({ page }) => {
    await page.goto('/workspace/portrait-animation');
    
    const leftImageFilePath = './fixtures/hedgehog.jpg';
    const rightImageFilePath = './fixtures/test_video.mp4';
    
    await page.getByTestId('left-image-input').setInputFiles(path.join(__dirname, leftImageFilePath));
    await page.getByTestId('right-image-input').setInputFiles(path.join(__dirname, rightImageFilePath));
    
    await page.getByTestId('next-button').click();
});
