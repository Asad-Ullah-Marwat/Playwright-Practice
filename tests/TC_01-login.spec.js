const { test, expect } = require('@playwright/test');
const { waitForDebugger } = require('node:inspector');

test.describe('TC_01 - Registered user login flow', () => {
  test('should log in with valid email/password and reach Choose Country page', async ({ page }) => {
    // Step 1: Navigate to the site
    await page.goto('https://dealphacloud.visionspring.org/manage-camps.php', { waitUntil: 'load' });
    //await expect(page).toHaveURL('https://dealphacloud.visionspring.org/manage-camps.php');
    //await expect(page.locator('text=SIGN in')).toBeVisible();

      await page.getByRole('button', { name: 'Sign-in with Office 365 (Use' }).click();



 page.waitForTimeout(5000)

    const emailLocator = page.locator('input[type="email"], input[name="email"], input[id*="email"]');
    await page.fill('input[type="email"], input[name="email"], input[id*="email"]', 'mammoth2@visionspring.org');
    await expect(emailLocator).toHaveValue('mammoth2@visionspring.org');

      await page.getByRole('button', { name: 'Next' }).click();


     page.waitForTimeout(5000)

    // Step 4: Enter valid password
    await page.fill('input[type="password"], input[name="password"], input[id*="password"]', 'Bat69423');
    const passwordElement = page.locator('input[type="password"], input[name="password"], input[id*="password"]');
    await expect(passwordElement).toHaveValue('Bat69423');

    // Step 5: Click SIGN in button to authenticate
      await page.getByRole('button', { name: 'Sign in' }).click();

      //await page.click('button:has-text("SIGN in"), input[type="submit"][value="SIGN in"]');

    // Step 6: Click Yes button (consent)
      await page.getByRole('button', { name: 'Yes' }).click();

    /*const yesButton = page.locator('button:has-text("Yes"), input[type="button"][value="Yes"], a:has-text("Yes")');
    await expect(yesButton).toBeVisible();
    await yesButton.click(); */

    // Step 7: Click SIGN IN button to reach dashboard
   // await page.click('button:has-text("SIGN IN"), input[type="submit"][value="SIGN IN"]');

    // Step 8: Verify landing on the expected Manage Camp/Choose country page
    await expect(page).toHaveURL(/.*(dashboard|index|manage-camps)/);
    await expect(page.locator('text=Choose country you want to access')).toBeVisible();
  });
});
