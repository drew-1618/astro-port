import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const noWebGL = () => {
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    return /webgl/.test(type) ? null : original.call(this, type, ...rest);
  };
};

// Nothing in these tests may reach the real form service.
test.beforeEach(async ({ context }) => {
  await context.route(/web3forms\.com|formspree\.io/, (route) => route.abort());
});

const axe = async (page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
};

for (const [name, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['phone', { width: 390, height: 844 }],
  ['landscape phone', { width: 844, height: 390 }],
]) {
  test(`starmap: every sector opens on ${name}`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize(viewport);
    await page.goto('./');
    await expect(page.locator('canvas')).toHaveCount(1);
    const nav = page.getByRole('navigation', { name: 'Sectors' });
    for (const label of ['Projects', 'Experience', 'Skills', 'Astro', 'Education']) {
      await nav.getByRole('button', { name: label }).click();
      await expect(page.locator('section, aside, div').filter({ has: page.getByRole('button', { name: 'Close sector panel' }) }).first()).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('private projects show a note and no links', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.getByRole('navigation', { name: 'Sectors' }).getByRole('button', { name: 'Projects' }).click();
  for (const title of ['Bridging Hope', 'Home Server']) {
    await page.getByRole('button', { name: new RegExp(title) }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toContainText(/private/i);
    await expect(dialog).toContainText(/details on request/i);
    await expect(dialog.getByRole('link')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  }
});

test('without WebGL the whole site is readable as text', async ({ page }) => {
  await page.addInitScript(noWebGL);
  await page.goto('./');
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Andrew Garrett Johnson');
  for (const title of ['Projects', 'Experience', 'Skills', 'Education']) {
    await expect(page.getByRole('heading', { level: 2, name: title })).toBeVisible();
  }
  expect(await axe(page)).toEqual([]);
});

test('#text opens the text page and links back to the starmap', async ({ page }) => {
  await page.goto('./#text');
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.getByRole('link', { name: 'Open the starmap' }).click();
  await expect(page.locator('canvas')).toHaveCount(1);
});

test('the resume downloads as a PDF', async ({ page }) => {
  await page.goto('./#text');
  const href = await page.getByRole('link', { name: 'Resume' }).first().getAttribute('href');
  const res = await page.request.get(href);
  expect(res.status()).toBe(200);
  expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

for (const theme of ['sky', 'red']) {
  test(`no WCAG A/AA violations in the projects panel (${theme})`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    if (theme === 'red') await page.getByRole('button', { name: /Red filter/ }).click();
    await page.getByRole('navigation', { name: 'Sectors' }).getByRole('button', { name: 'Projects' }).click();
    await page.waitForTimeout(1500);
    expect(await axe(page)).toEqual([]);
  });
}
