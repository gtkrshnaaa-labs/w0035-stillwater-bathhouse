const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const ROOT = path.resolve(__dirname, '../..');
const POSTS = ['the-case-for-shorter-heat', 'what-to-wear-and-what-to-leave-behind', 'why-we-plunge-between-rounds'];

async function imagesLoaded(page) {
  await page.evaluate(() => { document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); });
  await expect.poll(() => page.$$eval('img', (imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0)), { timeout: 7000 }).toBe(true);
}

test('home renders hero, sequence, room story, rituals, and journal teasers', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Come back to');
  await expect(page.locator('.sequence-grid li')).toHaveCount(4);
  await expect(page.locator('.ritual-card')).toHaveCount(3);
  await expect(page.locator('.journal-teaser')).toHaveCount(2);
  await expect(page.locator('.room-facts div')).toHaveCount(4);
  await imagesLoaded(page);
  expect(errors).toEqual([]);
});

test('rituals page shows three detailed rituals and a heat guide table', async ({ page }) => {
  await page.goto('/pages/rituals.html');
  await expect(page.locator('.ritual-block')).toHaveCount(3);
  await expect(page.locator('.ritual-block').first().locator('.ritual-sequence li')).toHaveCount(6);
  await expect(page.locator('.heat-table tbody tr')).toHaveCount(4);
  await expect(page.locator('.ritual-block').nth(1).locator('a.btn')).toHaveAttribute('href', 'pages/book.html?ritual=deep-heat');
});

test('planner updates total, summary, guests, and extras live', async ({ page }) => {
  await page.goto('/pages/book.html');
  await expect(page.locator('#summary-ritual')).toHaveText('Stillwater Circuit');
  await expect(page.locator('#summary-total')).toHaveText('$48');
  await page.locator('input[name="ritual"][value="deep-heat"]').check();
  await expect(page.locator('#summary-ritual')).toHaveText('Deep Heat');
  await expect(page.locator('#summary-total')).toHaveText('$62');
  await page.locator('[data-guest-inc]').click();
  await expect(page.locator('#summary-total')).toHaveText('$124');
  await page.locator('[data-extra][data-price="6"]').check();
  await expect(page.locator('#summary-total')).toHaveText('$136');
  await expect(page.locator('#summary-guests')).toHaveText('2 guests');
  await expect(page.locator('#summary-extras')).toContainText('Towel and robe set');
  await page.locator('#plan-date').selectOption('Sun 20 Dec');
  await page.locator('input[name="slot"][value="19:00"]').check();
  await expect(page.locator('#summary-when')).toHaveText('Sun 20 Dec / 19:00');
});

test('planner validates fields and saves confirmation across reloads', async ({ page }) => {
  await page.goto('/pages/book.html');
  await page.locator('.planner-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeHidden();
  await expect(page.locator('#plan-status')).toContainText('name and a valid email');
  await page.locator('input[name="ritual"][value="twilight-soak"]').check();
  await page.locator('#plan-name').fill('Nadia Frost');
  await page.locator('#plan-email').fill('nadia@example.com');
  await page.locator('[data-guest-inc]').click();
  await page.locator('[data-extra][data-price="9"]').check();
  await page.locator('.planner-summary button[type="submit"]').click();
  await expect(page.locator('#plan-result')).toBeVisible();
  await expect(page.locator('#plan-result')).toContainText('Nadia Frost');
  await expect(page.locator('#plan-result')).toContainText('Twilight Soak');
  await expect(page.locator('#plan-result')).toContainText('$126');
  await expect(page.locator('#plan-result')).toContainText('SW-2026-');
  await page.reload();
  await expect(page.locator('#plan-result')).toBeVisible();
  await expect(page.locator('#plan-result')).toContainText('Nadia Frost');
});

test('ritual query parameter preselects the planner ritual', async ({ page }) => {
  await page.goto('/pages/book.html?ritual=twilight-soak');
  await expect(page.locator('input[name="ritual"][value="twilight-soak"]')).toBeChecked();
  await expect(page.locator('#summary-ritual')).toHaveText('Twilight Soak');
  await expect(page.locator('#summary-total')).toHaveText('$54');
});

test('visit FAQ accordion toggles answers and aria-expanded', async ({ page }) => {
  await page.goto('/pages/visit.html');
  const first = page.locator('[data-faq="0"]');
  const answer = page.locator('#faq-a-0');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(answer).toBeHidden();
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(answer).toBeVisible();
  await expect(answer).toContainText('Swimwear and a change of dry clothes');
  await page.locator('[data-faq="1"]').click();
  await expect(page.locator('#faq-a-1')).toBeVisible();
  await first.click();
  await expect(answer).toBeHidden();
});

test('journal index lists three notes and article renders prose and related ritual', async ({ page }) => {
  await page.goto('/pages/journal.html');
  await expect(page.locator('.journal-card')).toHaveCount(3);
  await page.goto('/pages/journal/why-we-plunge-between-rounds.html');
  await expect(page.locator('h1')).toHaveText('Why we plunge between rounds');
  await expect(page.locator('.article-prose p')).toHaveCount(2);
  await expect(page.locator('.article-prose blockquote')).toBeVisible();
  await expect(page.locator('.article-aside a.btn')).toHaveAttribute('href', 'pages/book.html?ritual=twilight-soak');
  await imagesLoaded(page);
});

test('visit page lists hours, steps, etiquette, and contact', async ({ page }) => {
  await page.goto('/pages/visit.html');
  await expect(page.locator('.visit-steps li')).toHaveCount(4);
  await expect(page.locator('.hours-list div')).toHaveCount(4);
  await expect(page.locator('.etiquette-grid article')).toHaveCount(3);
  await expect(page.locator('.visit-card--dark a[href^="mailto:"]')).toBeVisible();
});

test('all routes render and internal links resolve', async ({ page }) => {
  const routes = ['index.html', 'pages/rituals.html', 'pages/book.html', 'pages/visit.html', 'pages/journal.html', ...POSTS.map((slug) => `pages/journal/${slug}.html`)];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of routes) {
    await page.goto('/' + (route === 'index.html' ? '' : route));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('.site-footer a[href="https://github.com/gtkrshnaaa"]')).toBeVisible();
    const links = await page.$$eval('a[href]', (nodes) => nodes.map((n) => ({ raw: n.getAttribute('href'), absolute: n.href })));
    for (const link of links) {
      if (!link.raw || link.raw.startsWith('#') || link.raw.startsWith('mailto:')) continue;
      const resolved = new URL(link.absolute);
      if (resolved.origin !== new URL(page.url()).origin) continue;
      const local = path.join(ROOT, decodeURIComponent(resolved.pathname));
      expect(fs.existsSync(local), `broken link ${link.raw} on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('responsive layouts avoid overflow and axe checks pass', async ({ page }) => {
  test.setTimeout(70000);
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/pages/rituals.html', '/pages/book.html', '/pages/visit.html']) {
      await page.goto(route);
      await imagesLoaded(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  const routes = ['/', '/pages/rituals.html', '/pages/book.html', '/pages/visit.html', '/pages/journal.html', '/pages/journal/the-case-for-shorter-heat.html'];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
    expect(results.violations, `axe violations on ${route}: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  }
  await page.goto('/pages/visit.html');
  await page.locator('[data-faq="0"]').click();
  let results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe faq open: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  await page.goto('/pages/book.html');
  await page.locator('#plan-name').fill('Nadia Frost');
  await page.locator('#plan-email').fill('nadia@example.com');
  await page.locator('.planner-summary button[type="submit"]').click();
  results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe plan confirmation: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
});
