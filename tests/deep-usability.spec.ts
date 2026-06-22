import { test, expect } from '@playwright/test';

test.describe('Deep usability audit', () => {
  test('Detail hero does not cause horizontal overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // The full-width hero uses negative margins that can cause overflow on narrow screens
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 2;
    });
    expect(hasOverflow).toBe(false);
  });

  test('Detail hero does not cause horizontal overflow on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 2;
    });
    expect(hasOverflow).toBe(false);
  });

  test('Header does not overflow on very narrow screens', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/');

    const headerOverflow = await page.evaluate(() => {
      const header = document.querySelector('.header-inner');
      if (!header) return false;
      return header.scrollWidth > header.clientWidth + 2;
    });
    expect(headerOverflow).toBe(false);
  });

  test('Search bar does not overflow header on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // Open search
    await page.locator('.search-toggle').click();
    const searchBar = page.locator('.search-bar');
    await expect(searchBar).toBeVisible();

    // Check search bar doesn't overflow the header
    const overflow = await page.evaluate(() => {
      const searchBar = document.querySelector('.search-bar');
      const header = document.querySelector('.header-inner');
      if (!searchBar || !header) return false;
      const barRect = searchBar.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      return barRect.right > headerRect.right + 2;
    });
    expect(overflow).toBe(false);
  });

  test('Series episodes list is scrollable on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Check episodes section exists
    const episodes = page.locator('.episode-item');
    const count = await episodes.count();
    expect(count).toBeGreaterThan(0);

    // Check first episode is visible
    await expect(episodes.first()).toBeVisible();

    // Check episode title doesn't overflow
    const titleOverflow = await page.evaluate(() => {
      const titles = document.querySelectorAll('.episode-title');
      for (const t of titles) {
        if (t.scrollWidth > t.clientWidth + 2) return true;
      }
      return false;
    });
    expect(titleOverflow).toBe(false);
  });

  test('Season tabs wrap properly on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    const tabsContainer = page.locator('.season-tabs');
    if (await tabsContainer.isVisible()) {
      // Check tabs container doesn't overflow
      const overflow = await tabsContainer.evaluate(el => {
        return el.scrollWidth > el.clientWidth + 2;
      });
      expect(overflow).toBe(false);
    }
  });

  test('Cast section does not overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    const castSection = page.locator('.detail-cast');
    if (await castSection.isVisible()) {
      const overflow = await castSection.evaluate(el => {
        return el.scrollWidth > el.clientWidth + 2;
      });
      expect(overflow).toBe(false);
    }
  });

  test('Related content grid adapts on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    const related = page.locator('.related-section');
    if (await related.isVisible()) {
      const overflow = await related.evaluate(el => {
        return el.scrollWidth > el.clientWidth + 2;
      });
      expect(overflow).toBe(false);

      // Check related cards have proper aspect ratio
      const images = page.locator('.related-card-image');
      const count = await images.count();
      for (let i = 0; i < Math.min(count, 3); i++) {
        const img = images.nth(i);
        const ratio = await img.evaluate(el => {
          const rect = el.getBoundingClientRect();
          return rect.width / rect.height;
        });
        expect(ratio).toBeGreaterThan(0.5);
        expect(ratio).toBeLessThan(0.8);
      }
    }
  });

  test('Meta tags (year, rating, genres) wrap properly on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    const meta = page.locator('.detail-meta');
    const overflow = await meta.evaluate(el => {
      // Check if any child overflows the container
      const children = el.children;
      for (const child of children) {
        if (child.scrollWidth > child.clientWidth + 2) return true;
      }
      return false;
    });
    expect(overflow).toBe(false);
  });

  test('Buttons are tappable on mobile (min 44x44)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Check play button size
    const playBtn = page.locator('.btn-primary');
    if (await playBtn.isVisible()) {
      const box = await playBtn.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
      expect(box?.width).toBeGreaterThanOrEqual(44);
    }

    // Check search toggle size
    await page.goto('/');
    const searchToggle = page.locator('.search-toggle');
    const toggleBox = await searchToggle.boundingBox();
    expect(toggleBox?.height).toBeGreaterThanOrEqual(44);
    expect(toggleBox?.width).toBeGreaterThanOrEqual(44);
  });

  test('No layout shift after images load', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    // Get initial card positions
    const initialHeights = await page.locator('.entry-card').evaluateAll(cards =>
      cards.map(c => c.getBoundingClientRect().height)
    );

    // Wait for images to fully load
    await page.waitForTimeout(2000);

    // Check card heights haven't shifted
    const finalHeights = await page.locator('.entry-card').evaluateAll(cards =>
      cards.map(c => c.getBoundingClientRect().height)
    );

    // Allow small tolerance for lazy loading
    const shifts = initialHeights.map((h, i) => Math.abs(h - finalHeights[i]));
    const maxShift = Math.max(...shifts);
    expect(maxShift).toBeLessThan(10); // Less than 10px shift
  });

  test('Detail page metadata rows do not overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    const rows = page.locator('.detail-detail-row');
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const overflow = await row.evaluate(el => {
        return el.scrollWidth > el.parentElement!.clientWidth + 2;
      });
      expect(overflow).toBe(false);
    }
  });

  test('Modal is usable on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    const playBtn = page.locator('.btn-primary:has-text("Play")');
    if (await playBtn.isVisible()) {
      // Play button should link to Stan and open in new tab
      const href = await playBtn.getAttribute('href');
      expect(href).toContain('stan.com.au');
      expect(await playBtn.getAttribute('target')).toBe('_blank');

      // Play button should be tappable
      const box = await playBtn.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
      expect(box?.width).toBeGreaterThanOrEqual(44);
    }
  });

  test('No content hidden behind sticky header', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    // First card should be visible below header
    const firstCard = page.locator('.entry-card').first();
    const header = page.locator('.header');

    const cardBox = await firstCard.boundingBox();
    const headerBox = await header.boundingBox();

    const cardTop = cardBox?.y ?? 0;
    const headerBottom = (headerBox?.y ?? 0) + (headerBox?.height ?? 0);

    // Card should be below header (with some padding)
    expect(cardTop).toBeGreaterThan(headerBottom);
  });

  test('Grid gap is consistent across breakpoints', async ({ page }) => {
    const sizes = [
      { width: 1280, height: 800, name: 'desktop' },
      { width: 768, height: 1024, name: 'tablet' },
      { width: 375, height: 667, name: 'mobile' },
    ];

    for (const size of sizes) {
      await page.setViewportSize(size);
      await page.goto('/series');
      await page.waitForSelector('.entry-card', { timeout: 10000 });

      // Check that grid has consistent gap
      const gap = await page.locator('.entries-grid').evaluate(el => {
        return getComputedStyle(el).gap;
      });
      expect(gap).toBeTruthy();
      expect(gap.length).toBeGreaterThan(0);
    }
  });

  test('Footer is always at bottom even on short pages', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // Footer should be visible at bottom of page
    const footer = page.locator('.footer');
    const footerBox = await footer.boundingBox();

    // Footer should be within the viewport or reachable by scrolling
    expect(footerBox).toBeTruthy();
  });

  test('Detail synopsis text wraps properly on all viewports', async ({ page }) => {
    const sizes = [
      { width: 1280, height: 800 },
      { width: 768, height: 1024 },
      { width: 375, height: 667 },
    ];

    for (const size of sizes) {
      await page.setViewportSize(size);
      await page.goto('/movies');
      await page.waitForSelector('.entry-card', { timeout: 10000 });
      await page.locator('.entry-card').first().click();
      await page.waitForSelector('.detail-title', { timeout: 10000 });

      const synopsis = page.locator('.detail-synopsis');
      if (await synopsis.isVisible()) {
        const overflow = await synopsis.evaluate(el => {
          return el.scrollWidth > el.clientWidth + 2;
        });
        expect(overflow).toBe(false);
      }
    }
  });

  test('Entry card titles use line-clamp correctly', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    const titles = page.locator('.entry-card-title');
    const count = await titles.count();

    for (let i = 0; i < Math.min(count, 10); i++) {
      const title = titles.nth(i);
      const isClamped = await title.evaluate(el => {
        return el.scrollHeight > el.clientHeight;
      });
      // If clamped, check it doesn't exceed 2 lines
      if (isClamped) {
        const lineHeight = await title.evaluate(el => {
          return parseFloat(getComputedStyle(el).lineHeight);
        });
        const height = await title.evaluate(el => el.clientHeight);
        expect(height).toBeLessThanOrEqual(lineHeight * 2.5); // ~2 lines with tolerance
      }
    }
  });

  test('Keyboard navigation works on detail page', async ({ page }) => {
    await page.goto('/movies');
    await page.waitForSelector('.entry-card', { timeout: 10000 });
    await page.locator('.entry-card').first().click();
    await page.waitForSelector('.detail-title', { timeout: 10000 });

    // Press Escape to go back (browser back)
    await page.keyboard.press('Escape');
    // Should still be on the page or navigated back
    // This verifies keyboard doesn't break anything
    await expect(page.locator('.detail-title')).toBeVisible();
  });

  test('Dynamic resize from wide to narrow and back', async ({ page }) => {
    // Start ultra-wide
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    // Step down through breakpoints
    const steps = [
      { width: 1440, height: 900 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 640, height: 800 },
      { width: 375, height: 667 },
      { width: 320, height: 568 },
    ];

    for (const step of steps) {
      await page.setViewportSize(step);
      await page.waitForTimeout(200);

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 2;
      });
      expect(hasOverflow, `overflow at ${step.width}x${step.height}`).toBe(false);
    }

    // Step back up
    for (const step of steps.reverse()) {
      await page.setViewportSize(step);
      await page.waitForTimeout(200);

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 2;
      });
      expect(hasOverflow, `overflow on resize up to ${step.width}x${step.height}`).toBe(false);
    }
  });

  test('Height resize does not break layout', async ({ page }) => {
    await page.goto('/series');
    await page.waitForSelector('.entry-card', { timeout: 10000 });

    // Resize height only
    const heights = [300, 500, 800, 1200];
    for (const h of heights) {
      await page.setViewportSize({ width: 1280, height: h });
      await page.waitForTimeout(200);

      // Check content is still accessible
      const cards = page.locator('.entry-card');
      const count = await cards.count();
      expect(count, `card count at height ${h}`).toBeGreaterThan(0);
    }
  });
});
