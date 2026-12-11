#!/usr/bin/env node
// Reads color tokens from src/app/globals.css and prints which foreground/background token pairs pass WCAG AA.
// Use it BEFORE choosing colors in a design, so only valid pairs are proposed.
//
// Usage: node token-matrix.mjs [path/to/globals.css] [--all]
//   default: shows passing pairs per background + the most common traps
//   --all:   prints the full ratio for every pair

import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--')) ?? 'src/app/globals.css';
const showAll = args.includes('--all');

const css = readFileSync(file, 'utf8');
const tokens = {};
for (const m of css.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,8})\s*;/g)) {
    let h = m[2].slice(1);
    if (h.length === 3) h = [...h].map((c) => c + c).join('');
    tokens[m[1]] ??= '#' + h.slice(0, 6).toLowerCase();
}
tokens.white ??= '#ffffff';
tokens.black ??= '#000000';

const lum = (h) => {
    const c = [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
};

const names = Object.keys(tokens);
// Heuristic: backgrounds are light surfaces/softs + dark brand colors; foregrounds are everything.
const bgs = names.filter((n) => /surface|soft|bg|navy|crimson|coral|white|black|ink$|dash|success$|warning$/.test(n));

console.log(`Tokens from ${file}: ${names.length}\n`);
console.log('Legend: AA = body text OK (>=4.5)  AA-large = only >=24px or >=18.66px bold, icons, UI borders (>=3)  FAIL = never\n');

for (const bg of bgs) {
    const rows = names
        .filter((fg) => fg !== bg)
        .map((fg) => ({ fg, r: ratio(tokens[fg], tokens[bg]) }))
        .sort((a, b) => b.r - a.r);
    const body = rows.filter((x) => x.r >= 4.5);
    const large = rows.filter((x) => x.r >= 3 && x.r < 4.5);
    console.log(`BG ${bg} ${tokens[bg]}`);
    console.log(`  AA body : ${body.map((x) => `${x.fg} ${x.r.toFixed(2)}`).join(', ') || '(none)'}`);
    console.log(`  AA-large: ${large.map((x) => `${x.fg} ${x.r.toFixed(2)}`).join(', ') || '(none)'}`);
    if (showAll) {
        const fail = rows.filter((x) => x.r < 3);
        console.log(`  FAIL    : ${fail.map((x) => `${x.fg} ${x.r.toFixed(2)}`).join(', ')}`);
    }
    console.log('');
}

// Traps: brand/accent colors that look strong but fail as text on common surfaces
const surfaces = names.filter((n) => /^(surface|white)/.test(n) || n === 'white');
const traps = [];
for (const fg of names.filter((n) => !/surface|soft|line|track|bg/.test(n)))
    for (const bg of surfaces) {
        const r = ratio(tokens[fg], tokens[bg]);
        if (r < 4.5 && r >= 1.5) traps.push(`${fg} on ${bg}: ${r.toFixed(2)}${r < 3 ? ' FAIL' : ' large-only'}`);
    }
if (traps.length) console.log('TRAPS (do not use as body text):\n  ' + traps.join('\n  '));
