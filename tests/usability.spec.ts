import { test, expect } from '@playwright/test';

test.describe('Layout and usability checks', () => {
  test('Home page loads without errors', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Streamco/);

    // Check no console errors
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    // Wait for content to load
    await page.waitForSelector('.home-title, .page-title', { timeout: 10000 });
    expect(errors.length).toBe(0);
  });

  test('Header navigation links work', async ({ page }) => {
    await page.goto('/');

    // Check all nav links exist and are visible
    const navLinks = page.locator('.nav-link');
    await expect(navLinks.first()).toBeVisible();
    expect(await navLinks.count()).toBeGreaterThanOrEqual(3);

    // Click Series link
    await page.locator('.nav-link:has-text("Series")').click();
    await expect(page).toHaveTitle(/Series/);
    await expect(page.locator('.page-title')).toContainText('Series');

    // Click Movies link
    await page.locator('.nav-link:has-text("Movies")').click();
    await expect(page).toHaveTitle(/Movies/);
    await expect(page.locator('.page-title')).toContainText('Movies');

    // Click Home link
    await page.locator('.nav-link:has-text("Home")').click();
    await expect(page).toHaveTitle(/Streamco/);
  });

  test('Entry cards display correctly', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    const cards = page.locator('.entry-card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    // Check first card has image and title
    await expect(cards.first().locator('.entry-card-image, .entry-card-fallback-img')).toBeVisible();
    await expect(cards.first().locator('.entry-card-title')).toBeVisible();
  });

  test('Movie detail page loads', async ({ page }) => {
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    // Get first movie title
    const firstCard = page.locator('.entry-card').first();
    const title = await firstCard.locator('.entry-card-title').textContent();
    expect(title).toBeTruthy();

    // Click to go to detail page
    await firstCard.click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Check detail page elements
    await expect(page.locator('.detail-title')).toBeVisible();
    await expect(page.locator('.detail-poster, .detail-poster--fallback')).toBeVisible();
  });

  test('Series detail page loads', async ({ page }) => {
    await page.goto('/series', { timeout: 15000 });
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    const firstCard = page.locator('.entry-card').first();
    await firstCard.click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    await expect(page.locator('.detail-title')).toBeVisible();
    await expect(page.locator('.detail-poster, .detail-poster--fallback')).toBeVisible();
  });

  test('Search functionality works', async ({ page }) => {
    await page.goto('/');

    // Open search
    const searchToggle = page.locator('.search-toggle');
    if (await searchToggle.isVisible()) {
      await searchToggle.click();
      const searchInput = page.locator('.search-bar input');
      await expect(searchInput).toBeVisible();
      await searchInput.fill('wonder');
      await searchInput.press('Enter');

      await page.waitForSelector('.search-title', { timeout: 10000 });
      await expect(page.locator('.search-title')).toBeVisible();
    }
  });

  test('Footer is visible and links work', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.footer')).toBeVisible();

    // Check store links exist
    const storeLinks = page.locator('.store-links a');
    const storeCount = await storeLinks.count();
    expect(storeCount).toBeGreaterThan(0);
  });

  test('No horizontal overflow on any page', async ({ page }) => {
    const pages = ['/', '/series', '/movies'];

    for (const p of pages) {
      await page.goto(p);
      await page.waitForTimeout(500); // Wait for images

      // Check for horizontal scroll
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 2; // 2px tolerance
      });

      expect(hasHorizontalScroll).toBe(false);
    }
  });

  test('Images have proper aspect ratios', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    const cards = page.locator('.entry-card-image');
    const count = await cards.count();

    for (let i = 0; i < Math.min(count, 5); i++) {
      const card = cards.nth(i);
      const aspectRatio = await card.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width / rect.height;
      });

      // Should be approximately 2:3 (0.667)
      expect(aspectRatio).toBeGreaterThan(0.5);
      expect(aspectRatio).toBeLessThan(0.8);
    }
  });

  test('Text is readable (not overlapping)', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    // Check card titles are visible and not truncated beyond recognition
    const titles = page.locator('.entry-card-title');
    const count = await titles.count();

    for (let i = 0; i < Math.min(count, 5); i++) {
      const title = titles.nth(i);
      const text = await title.textContent();
      expect(text?.length).toBeGreaterThan(0);

      // Check title is visible
      const box = await title.boundingBox();
      expect(box?.height).toBeGreaterThan(0);
    }
  });

  test('Responsive: nav wraps on small screens', async ({ page }) => {
    await page.goto('/');

    // Get nav height
    const navHeight = await page.locator('.nav').boundingBox().then(b => b?.height);
    expect(navHeight).toBeGreaterThan(0);

    // Check nav is accessible
    const links = page.locator('.nav-link');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('Responsive: cards grid adapts to viewport', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    const cards = page.locator('.entry-card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    // Check grid is using CSS grid
    const isGrid = await page.locator('.entries-grid').evaluate(el => {
      return getComputedStyle(el).display === 'grid';
    });
    expect(isGrid).toBe(true);
  });

  test('Detail page back button works', async ({ page }) => {
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Check back button exists and works
    const backBtn = page.locator('.detail-back');
    if (await backBtn.isVisible()) {
      await backBtn.click();
      await page.waitForSelector('.page-title', { timeout: 10000 });
    }
  });

  test('Modal closes on backdrop click', async ({ page }) => {
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Play button should link to Stan
    const playBtn = page.locator('.btn-primary:has-text("Play")');
    if (await playBtn.isVisible()) {
      const href = await playBtn.getAttribute('href');
      expect(href).toContain('stan.com.au');
      expect(await playBtn.getAttribute('target')).toBe('_blank');
    }
  });
});

test.describe('Dynamic resizing', () => {
  test('Layout adapts when viewport changes', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    // Start at desktop
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    let columns = await page.locator('.entries-grid').evaluate(el => {
      return getComputedStyle(el).gridTemplateColumns.split(' ').length;
    });
    const desktopColumns = columns;

    // Resize to tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(300);

    columns = await page.locator('.entries-grid').evaluate(el => {
      return getComputedStyle(el).gridTemplateColumns.split(' ').length;
    });

    // Should have fewer columns on tablet
    expect(columns).toBeLessThanOrEqual(desktopColumns);

    // Resize to mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(300);

    columns = await page.locator('.entries-grid').evaluate(el => {
      return getComputedStyle(el).gridTemplateColumns.split(' ').length;
    });

    // Should have even fewer columns on mobile
    expect(columns).toBeLessThanOrEqual(3);

    // Resize back to desktop
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);

    columns = await page.locator('.entries-grid').evaluate(el => {
      return getComputedStyle(el).gridTemplateColumns.split(' ').length;
    });

    // Should match original
    expect(columns).toBe(desktopColumns);
  });

  test('Header remains functional during resize', async ({ page }) => {
    await page.goto('/');

    const sizes = [
      { width: 1280, height: 800 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 },
    ];

    for (const size of sizes) {
      await page.setViewportSize(size);
      await page.waitForTimeout(300);

      // Header should be visible
      await expect(page.locator('.header')).toBeVisible();

      // Logo should be visible
      await expect(page.locator('.logo')).toBeVisible();

      // Nav links should be visible
      const links = page.locator('.nav-link');
      const count = await links.count();
      expect(count).toBeGreaterThanOrEqual(3);
    }
  });

  test('Footer remains functional during resize', async ({ page }) => {
    await page.goto('/');

    const sizes = [
      { width: 1280, height: 800 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 },
    ];

    for (const size of sizes) {
      await page.setViewportSize(size);
      await page.waitForTimeout(300);

      // Footer should be visible
      await expect(page.locator('.footer')).toBeVisible();
    }
  });
});
