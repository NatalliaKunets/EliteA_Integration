import { test, expect } from '@playwright/test';

// Test suite for EPAM website navigation
test.describe('EPAM - Client Work navigation', () => {
  test('Navigate from Services to Client Work and verify title', async ({ page }) => {
    // Navigate to the EPAM homepage
    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

    // Dismiss cookie/banner if present to avoid blocking interactions
    try {
      const acceptButton = page.locator('button:has-text("Accept")');
      if (await acceptButton.isVisible()) {
        await acceptButton.click();
      }
    } catch (e) {
      // ignore if the cookie button is not present or other errors
    }

    // Locate the "Services" header link and ensure it's visible
    const servicesLink = page.getByRole('link', { name: /^Services$/i });
    await expect(servicesLink).toBeVisible({ timeout: 10000 });

    // Hover or click to reveal the submenu (some sites show a mega menu on hover)
    await servicesLink.hover();

    // Wait for the "Explore Our Client Work" link to appear in the menu
    const exploreClientWorkLink = page.getByRole('link', { name: /Explore Our Client Work/i });
    await expect(exploreClientWorkLink).toBeVisible({ timeout: 10000 });

    // Click the link and wait for navigation to complete
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'load', timeout: 20000 }),
      exploreClientWorkLink.click(),
    ]);

    // Verify that the "Client Work" text is visible on the destination page
    const clientWorkText = page.getByText(/Client Work/i);
    await expect(clientWorkText).toBeVisible({ timeout: 10000 });
  });
});
