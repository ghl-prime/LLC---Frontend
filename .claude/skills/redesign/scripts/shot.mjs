#!/usr/bin/env node
// Screenshot one element (or the viewport) of a page at given widths.
// Usage: node shot.mjs <url> <out-prefix> [--selector "<css>"] [--widths 1440,390] [--full]
// Writes <out-prefix>-<width>.png and prints the element's size (useful to compare column heights).
import { existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';

const a = process.argv.slice(2);
const [url, out] = a.filter((x, i) => !x.startsWith('--') && !['--selector', '--widths'].includes(a[i - 1]));
const opt = (n, d) => (a.includes(n) ? a[a.indexOf(n) + 1] : d);
const selector = opt('--selector', null);
const widths = opt('--widths', '1440,390').split(',').map(Number);
const full = a.includes('--full');
if (!url || !out) {
    console.error('Usage: node shot.mjs <url> <out-prefix> [--selector css] [--widths 1440,390] [--full]');
    process.exit(2);
}

function loadPlaywright() {
    const req = (base) => {
        try {
            return createRequire(join(base, 'noop.js'))('playwright');
        } catch {
            return null;
        }
    };
    const pw = req(process.cwd());
    if (pw) return pw;
    for (const c of [join(process.env.LOCALAPPDATA ?? '', 'npm-cache', '_npx'), join(homedir(), '.npm', '_npx')]) {
        if (!existsSync(c)) continue;
        for (const d of readdirSync(c)) {
            const p = req(join(c, d, 'node_modules'));
            if (p) return p;
        }
    }
    console.error('Playwright not found. Run once: npx -y playwright install chromium');
    process.exit(2);
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
try {
    for (const w of widths) {
        const page = await browser.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 }, reducedMotion: 'reduce' });
        await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
        await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 700) {
                scrollTo(0, y);
                await new Promise((r) => setTimeout(r, 80));
            }
            scrollTo(0, 0);
        });
        await page.waitForTimeout(1500);
        const file = `${out}-${w}.png`;
        if (selector) {
            const el = page.locator(selector).first();
            await el.scrollIntoViewIfNeeded();
            await page.waitForTimeout(600);
            const box = await el.boundingBox();
            await el.screenshot({ path: file });
            console.log(`${file}  ${Math.round(box?.width ?? 0)}x${Math.round(box?.height ?? 0)}`);
        } else {
            await page.screenshot({ path: file, fullPage: full });
            console.log(file);
        }
        await page.close();
    }
} finally {
    await browser.close();
}
