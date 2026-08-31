/**
 * §8/§9: nula axe porušení.
 *
 * Zadanie predpisuje `@axe-core/cli`, ten však potrebuje chromedriver, ktorý
 * v tomto prostredí nie je (k dispozícii je Chromium cez Playwright).
 * Spúšťame preto rovnaký engine axe-core, len cez Playwright.
 *
 *   node scripts/a11y.mjs / /styleguide
 */
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const routes = process.argv.slice(2);
if (routes.length === 0) routes.push('/');

const browser = await chromium.launch();
let total = 0;

for (const route of routes) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle' });
  await page.addScriptTag({ content: axeSource });
  const results = await page.evaluate(async () =>
    await window.axe.run(document, {
      resultTypes: ['violations'],
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
    }),
  );

  if (results.violations.length === 0) {
    console.log(`✓ ${route}: 0 porušení`);
  } else {
    total += results.violations.length;
    console.log(`✗ ${route}: ${results.violations.length} porušení`);
    for (const v of results.violations) {
      console.log(`   [${v.impact}] ${v.id} — ${v.help}`);
      for (const node of v.nodes.slice(0, 3)) console.log(`      ${node.target.join(' ')}`);
    }
  }
  await ctx.close();
}

await browser.close();
if (total > 0) process.exit(1);
console.log('axe ok');
