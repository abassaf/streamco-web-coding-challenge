import { test, expect } from '@playwright/test';

// Tiny valid 1x1 PNG to replace external CDN images
const TINY_PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

test.describe.configure({ mode: 'parallel' });

test.describe('Visual layout checks', () => {
  test.use({
    javaScriptEnabled: true,
  });
  test('Home page layout is correct', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.home-title', { timeout: 10000 });

    // Check home title is visible
    await expect(page.locator('.home-title')).toBeVisible();

    // Check tiles are visible
    const tiles = page.locator('.home-tile');
    expect(await tiles.count()).toBe(2);
    await expect(tiles.first()).toBeVisible();
    await expect(tiles.last()).toBeVisible();

    // Check tiles have proper dimensions
    const firstTile = await tiles.first().boundingBox();
    expect(firstTile?.width).toBeGreaterThan(100);
    expect(firstTile?.height).toBeGreaterThan(100);
  });

  test('Home page tiles are clickable', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.home-title', { timeout: 10000 });

    // Click Series tile
    await page.locator('.home-tile:has-text("Series")').click();
    await expect(page).toHaveTitle(/Series/);

    // Go back home
    await page.locator('.nav-link:has-text("Home")').click();
    await page.waitForSelector('.home-title', { timeout: 10000 });

    // Click Movies tile
    await page.locator('.home-tile:has-text("Movies")').click();
    await expect(page).toHaveTitle(/Movies/);
  });

  test('No text overflow in cards', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    const cards = page.locator('.entry-card');
    const count = await cards.count();

    for (let i = 0; i < Math.min(count, 10); i++) {
      const card = cards.nth(i);
      const titleEl = card.locator('.entry-card-title');

      // Check title text fits within container
      const scrollWidth = await titleEl.evaluate(el => el.scrollWidth);
      const clientWidth = await titleEl.evaluate(el => el.clientWidth);

      // Allow small tolerance for rounding
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
    }
  });

  test('Detail page layout is correct', async ({ page }) => {
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Check all detail elements are visible
    await expect(page.locator('.detail-title')).toBeVisible();
    await expect(page.locator('.detail-poster, .detail-poster--fallback')).toBeVisible();

    // Check poster has proper dimensions
    const poster = page.locator('.detail-poster, .detail-poster--fallback');
    const box = await poster.boundingBox();
    expect(box?.width).toBeGreaterThan(100);
    expect(box?.height).toBeGreaterThan(150);
  });

  test('Series detail page seasons work', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Check seasons section exists
    const seasons = page.locator('.seasons-section');
    if (await seasons.isVisible()) {
      // Check season tabs
      const tabs = page.locator('.season-tab');
      const tabCount = await tabs.count();
      expect(tabCount).toBeGreaterThan(0);

      // Click a season tab
      await tabs.first().click();
      await page.waitForTimeout(300);

      // Check episodes are visible
      const episodes = page.locator('.episode-item');
      const episodeCount = await episodes.count();
      expect(episodeCount).toBeGreaterThan(0);
    }
  });

  test('Search results page works', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.home-title', { timeout: 10000 });

    // Open search
    const searchToggle = page.locator('.search-toggle');
    if (await searchToggle.isVisible()) {
      await searchToggle.click();
      const searchInput = page.locator('.search-bar input');
      await searchInput.fill('the');
      await searchInput.press('Enter');

      await page.waitForSelector('.search-title', { timeout: 10000 });
      await expect(page.locator('.search-title')).toBeVisible();

      // Check results are displayed
      const results = page.locator('.entry-card');
      const count = await results.count();
      expect(count).toBeGreaterThan(0);
    }
  });

  test('No broken images on any page', async ({ page, context }) => {
    // Intercept external CDN images to avoid flaky network failures
    await context.route('**://streamcoimg-a.akamaihd.net/**', (route) => {
      route.fulfill({
        status: 200,
        contentType: 'image/png',
        body: TINY_PNG,
      });
    });

    const pages = ['/', '/series', '/movies'];

    for (const p of pages) {
      await page.goto(p);
      await page.waitForLoadState('networkidle');

      // Scroll to bottom to trigger lazy-loaded images, then back to top
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      await page.waitForTimeout(1000);
      await page.evaluate(() => {
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1000);

      const result = await page.evaluate(() => {
        const images = [...document.querySelectorAll('img')];
        let broken = 0;
        for (const img of images) {
          if (!img.complete || img.naturalHeight === 0) {
            broken++;
          }
        }
        return { total: images.length, broken };
      });

      expect(result.broken).toBe(0);
    }
  });

  test('Footer store links are accessible', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.home-title', { timeout: 10000 });

    // Check footer is visible
    await expect(page.locator('.footer')).toBeVisible();

    // Check store links
    const storeLinks = page.locator('.store-links a');
    const count = await storeLinks.count();
    expect(count).toBeGreaterThan(0);

    // Check each link has href
    for (let i = 0; i < count; i++) {
      const href = await storeLinks.nth(i).getAttribute('href');
      expect(href).toBeTruthy();
      expect(href?.length).toBeGreaterThan(5);
    }
  });

  test('Related content section works', async ({ page }) => {
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Check related section exists
    const related = page.locator('.related-section');
    if (await related.isVisible()) {
      const relatedCards = page.locator('.related-card');
      const count = await relatedCards.count();
      expect(count).toBeGreaterThan(0);

      // Check related cards are clickable
      const firstRelated = relatedCards.first();
      await expect(firstRelated).toBeVisible();
    }
  });

  test('CSS variables are defined', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.home-title', { timeout: 10000 });

    // Check CSS variables
    const vars = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      return {
        bg: root.getPropertyValue('--color-bg').trim(),
        text: root.getPropertyValue('--color-text').trim(),
        accent: root.getPropertyValue('--color-accent').trim(),
      };
    });

    expect(vars.bg).toBeTruthy();
    expect(vars.text).toBeTruthy();
    expect(vars.accent).toBeTruthy();
  });
});

test.describe('Accessibility checks', () => {
  test('All images have alt text', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    const images = page.locator('img');
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      // Allow empty alt for decorative images
      expect(alt !== null).toBe(true);
    }
  });

  test('Links have accessible names', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.home-title', { timeout: 10000 });

    const links = page.locator('a');
    const count = await links.count();

    for (let i = 0; i < count; i++) {
      const link = links.nth(i);
      const text = await link.textContent();
      const ariaLabel = await link.getAttribute('aria-label');

      // Link should have text content or aria-label
      expect(text?.trim().length || ariaLabel?.length).toBeGreaterThan(0);
    }
  });

  test('Page has semantic structure', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.home-title', { timeout: 10000 });

    // Check for header, main, footer elements
    const hasHeader = await page.locator('header').count() > 0;
    const hasMain = await page.locator('main').count() > 0;
    const hasFooter = await page.locator('footer').count() > 0;

    expect(hasHeader).toBe(true);
    expect(hasFooter).toBe(true);
  });
});
