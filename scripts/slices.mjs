/**
 * Pomôcka k §9: celostránkové screenshoty sú príliš vysoké na posúdenie.
 * Tento skript ich nakrája na čitateľné pásy do .shots/review/.
 *
 *   node scripts/slices.mjs /styleguide
 */
import { chromium } from 'playwright';
import { mkdir, rm } from 'node:fs/promises';

const route = process.argv[2] ?? '/';
const label = route.replaceAll('/', '_') || '_home';

await rm('.shots/review', { recursive: true, force: true });
await mkdir('.shots/review', { recursive: true });

const browser = await chromium.launch();
for (const job of [
  { name: `desktop${label}`, width: 1440, slice: 1300 },
  { name: `mobile${label}`, width: 390, slice: 800 },
]) {
  const ctx = await browser.newContext({
    viewport: { width: job.width, height: job.slice },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle' });
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const count = Math.ceil(total / job.slice);
  for (let i = 0; i < count; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), i * job.slice);
    await page.waitForTimeout(80);
    await page.screenshot({ path: `.shots/review/${job.name}-${String(i).padStart(2, '0')}.png` });
  }
  console.log(`${job.name}: ${count} slices, page height ${total}px`);
  await ctx.close();
}
await browser.close();
