const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  try {
    await page.goto('http://localhost:3001/', { waitUntil: 'networkidle' });

    await page.getByRole('heading', { name: 'Home' }).waitFor();
    await page.getByText('Hello from the new X-style portal. The first post is live.').waitFor();

    const message = 'Posted from the newly created portal.';
    await page.getByLabel('Post text').fill(message);
    await page.getByLabel('Create a post').getByRole('button', { name: 'Post', exact: true }).click();

    const firstPost = await page.locator('.post-text').first().textContent();
    assert.equal(firstPost, message);
  } finally {
    await browser.close();
  }
})();
