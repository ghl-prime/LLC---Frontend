#!/usr/bin/env node
// Runtime WCAG contrast audit. Renders the real page in Chromium and measures the ACTUAL colors the user
// sees: computed text color (incl. opacity, color-mix, /alpha modifiers) against the effective background
// (alpha-composited through ancestors). Flags text over images/gradients for manual review.
//
// Usage:
//   node contrast-audit.mjs <url> [--scope "<css selector>"] [--widths 1440,390] [--hover] [--dark] [--json]
// Exit code 1 when any failure is found.

import { existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';

// ---------- args ----------
const argv = process.argv.slice(2);
const url = argv.find((a) => !a.startsWith('--') && !isFlagValue(a));
function isFlagValue(a) {
    const i = argv.indexOf(a);
    return i > 0 && ['--scope', '--widths'].includes(argv[i - 1]);
}
const opt = (name, def) => {
    const i = argv.indexOf(name);
    return i >= 0 ? argv[i + 1] : def;
};
const scope = opt('--scope', 'body');
const widths = opt('--widths', '1440,390').split(',').map(Number);
const doHover = argv.includes('--hover');
const dark = argv.includes('--dark');
const asJson = argv.includes('--json');
if (!url) {
    console.error('Usage: node contrast-audit.mjs <url> [--scope sel] [--widths 1440,390] [--hover] [--dark] [--json]');
    process.exit(2);
}

// ---------- load playwright (project, global, or npx cache) ----------
async function loadPlaywright() {
    const tryReq = (base) => {
        try {
            return createRequire(join(base, 'noop.js'))('playwright');
        } catch {
            return null;
        }
    };
    let pw = tryReq(process.cwd());
    if (pw) return pw;
    const caches = [
        join(process.env.LOCALAPPDATA ?? '', 'npm-cache', '_npx'),
        join(homedir(), 'AppData', 'Local', 'npm-cache', '_npx'),
        join(homedir(), '.npm', '_npx')
    ];
    for (const c of caches) {
        if (!existsSync(c)) continue;
        for (const d of readdirSync(c)) {
            const base = join(c, d, 'node_modules');
            if (existsSync(join(base, 'playwright'))) {
                pw = tryReq(base);
                if (pw) return pw;
            }
        }
    }
    console.error('Playwright not found. Run once: npx -y playwright install chromium');
    process.exit(2);
}

const { chromium } = await loadPlaywright();

// ---------- in-page audit ----------
function pageAudit({ scope, hoverTarget }) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 1;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    const toRGBA = (c) => {
        if (!c || c === 'transparent') return [0, 0, 0, 0];
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = '#000';
        ctx.fillStyle = c;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
        return [r, g, b, a / 255];
    };
    const blend = (top, bottom) => {
        const a = top[3];
        return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1);
    };
    const lum = ([r, g, b]) => {
        const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const ratio = (a, b) => {
        const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
        return (x + 0.05) / (y + 0.05);
    };
    const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
    const path = (el) => {
        const parts = [];
        while (el && el.nodeType === 1 && parts.length < 4) {
            let s = el.tagName.toLowerCase();
            if (el.id) s += '#' + el.id;
            else if (typeof el.className === 'string' && el.className.trim())
                s += '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.');
            parts.unshift(s);
            el = el.parentElement;
        }
        return parts.join(' > ');
    };

    // Effective background + whether something non-solid (image/gradient/media) sits behind
    const background = (el) => {
        const layers = [];
        let unsure = null;
        let opaqueAncestor = null;
        let node = el;
        while (node && node.nodeType === 1) {
            const cs = getComputedStyle(node);
            if (cs.backgroundImage && cs.backgroundImage !== 'none') unsure ||= 'background-image/gradient';
            const bg = toRGBA(cs.backgroundColor);
            if (bg[3] > 0) layers.push(bg);
            if (bg[3] >= 1) {
                opaqueAncestor = node;
                break;
            }
            node = node.parentElement;
        }
        let out = [255, 255, 255, 1]; // canvas default
        for (let i = layers.length - 1; i >= 0; i--) out = blend(layers[i], out);
        // Layers painted behind the text that are NOT ancestors (absolutely positioned photos, gradient overlays,
        // colored panels). Their pixels can't be composited reliably, so flag them for a manual screenshot check.
        let r = el.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth) {
            el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
            r = el.getBoundingClientRect();
        }
        const cx = r.left + Math.min(r.width / 2, 20),
            cy = r.top + r.height / 2;
        if (cx >= 0 && cy >= 0 && cx < innerWidth && cy < innerHeight) {
            const stack = document.elementsFromPoint(cx, cy);
            const idx = stack.indexOf(el);
            const below = idx >= 0 ? stack.slice(idx + 1) : stack;
            for (const b of below) {
                if (b === opaqueAncestor) break; // reached the solid background we already measured
                if (b.contains(el)) continue; // ancestor: already composited above
                if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/.test(b.tagName)) {
                    unsure ||= 'text over ' + b.tagName.toLowerCase();
                    break;
                }
                const bs = getComputedStyle(b);
                if (bs.backgroundImage && bs.backgroundImage !== 'none') {
                    unsure ||= 'text over a gradient/image layer';
                    break;
                }
                if (toRGBA(bs.backgroundColor)[3] > 0) {
                    unsure ||= 'text over a positioned color layer';
                    break;
                }
            }
        }
        return { bg: out, unsure };
    };

    const effOpacity = (el) => {
        let o = 1;
        for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
        return o;
    };

    const visible = (el) => {
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) return false;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') return false;
        if (el.closest('[aria-hidden="true"], .sr-only')) return false;
        return effOpacity(el) > 0.05;
    };

    const roots = hoverTarget ? [hoverTarget] : [...document.querySelectorAll(scope)];
    const results = [];
    const seen = new Set();
    for (const root of roots) {
        const els = [root, ...root.querySelectorAll('*')];
        for (const el of els) {
            if (seen.has(el)) continue;
            seen.add(el);
            const isIcon = el.tagName === 'svg' && el.getBoundingClientRect().width >= 12;
            const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
            if ((!hasText && !isIcon) || !visible(el)) continue;
            if (el.closest('svg') && !isIcon) continue;

            const cs = getComputedStyle(el);
            let fg = toRGBA(isIcon ? (cs.stroke !== 'none' ? cs.stroke : cs.fill) || cs.color : cs.color);
            if (isIcon && fg[3] === 0) fg = toRGBA(cs.color);
            fg[3] *= effOpacity(el);
            const { bg, unsure } = background(el);
            const fgSolid = blend(fg, bg);
            const r = ratio(fgSolid, bg);
            const size = parseFloat(cs.fontSize);
            const weight = parseInt(cs.fontWeight, 10);
            const large = size >= 24 || (size >= 18.66 && weight >= 700);
            const need = isIcon || large ? 3 : 4.5;
            const text = isIcon
                ? '[icon]'
                : [...el.childNodes]
                      .filter((n) => n.nodeType === 3)
                      .map((n) => n.textContent.trim())
                      .join(' ')
                      .slice(0, 60);
            results.push({
                text,
                where: path(el),
                fg: hex(fgSolid),
                fgRaw: cs.color,
                bg: hex(bg),
                ratio: Math.round(r * 100) / 100,
                need,
                size: Math.round(size),
                weight,
                pass: r >= need,
                unsure
            });
        }
    }
    return results;
}

// ---------- run ----------
const browser = await chromium.launch();
const report = [];
try {
    for (const w of widths) {
        const ctxB = await browser.newContext({
            viewport: { width: w, height: w < 600 ? 844 : 900 },
            colorScheme: dark ? 'dark' : 'light',
            reducedMotion: 'reduce'
        });
        const page = await ctxB.newPage();
        await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
        await page.waitForTimeout(1200);
        // scroll through to trigger lazy content / in-view animations
        await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 600) {
                scrollTo(0, y);
                await new Promise((r) => setTimeout(r, 60));
            }
            scrollTo(0, 0);
        });
        await page.waitForTimeout(400);

        const base = await page.evaluate(pageAudit, { scope, hoverTarget: null });
        base.forEach((r) => report.push({ width: w, state: 'default', ...r }));

        if (doHover && w >= 1024) {
            const handles = await page.$$(`${scope} a, ${scope} button, ${scope} [role="button"]`);
            for (const h of handles.slice(0, 80)) {
                try {
                    await h.scrollIntoViewIfNeeded({ timeout: 1000 });
                    await h.hover({ timeout: 1000 });
                    await page.waitForTimeout(250);
                    const res = await h.evaluate((el, fn) => new Function(`return (${fn})`)()({ hoverTarget: el }), pageAudit.toString());
                    res.forEach((r) => report.push({ width: w, state: 'hover', ...r }));
                } catch {
                    /* element not hoverable */
                }
            }
            await page.mouse.move(0, 0);
        }
        await ctxB.close();
    }
} finally {
    await browser.close();
}

// ---------- output ----------
const key = (r) => `${r.state}|${r.width}|${r.where}|${r.text}|${r.fg}|${r.bg}`;
const uniq = [...new Map(report.map((r) => [key(r), r])).values()];
const fails = uniq.filter((r) => !r.pass && !r.unsure);
const manual = uniq.filter((r) => r.unsure);
const passes = uniq.filter((r) => r.pass && !r.unsure);

if (asJson) {
    console.log(JSON.stringify({ url, scope, fails, manual, passCount: passes.length }, null, 2));
} else {
    console.log(`\nContrast audit: ${url}  scope="${scope}"  widths=${widths.join(',')}${dark ? '  [dark]' : ''}${doHover ? '  [+hover]' : ''}`);
    console.log(`Checked ${uniq.length} text/icon elements: ${passes.length} pass, ${fails.length} FAIL, ${manual.length} need manual check\n`);
    const row = (r) =>
        `  [${r.state}@${r.width}] ${r.ratio.toFixed(2)}:1 (need ${r.need}) fg ${r.fg} on ${r.bg}  ${r.size}px/${r.weight}  "${r.text}"\n      ${r.where}${r.fgRaw.includes('/') || /color-mix|oklab|rgba/.test(r.fgRaw) ? `\n      raw color: ${r.fgRaw}` : ''}`;
    if (fails.length) {
        console.log('FAILURES (fix these):');
        fails.sort((a, b) => a.ratio - b.ratio).forEach((r) => console.log(row(r)));
    }
    if (manual.length) {
        console.log('\nMANUAL CHECK (text over image/gradient; ratio shown is vs solid fallback only):');
        manual.forEach((r) => console.log(row(r) + `\n      reason: ${r.unsure}`));
    }
    if (!fails.length && !manual.length) console.log('All checked elements pass WCAG AA.');
}
process.exit(fails.length ? 1 : 0);
