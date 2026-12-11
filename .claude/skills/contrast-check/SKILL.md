---
name: contrast-check
description: Measure and fix WCAG AA color contrast on real rendered pages (including hover states, opacity, /alpha colors, and text over images), and pick only valid token pairs before designing. Use whenever colors change, after any UI/design edit, in /redesign phases 3 and 6, or when the user reports text that is hard to read.
argument-hint: [url or route, e.g. "/" or "http://localhost:3000/courses"] [optional CSS selector scope]
---

# /contrast-check: measure contrast, never guess it

Colors break because contrast gets judged by eye, or from class names in code. Class names lie: `text-white/65`,
`opacity-70`, `color-mix`, hover states, parent opacity, and images behind text all change the real color.
This skill measures what the browser actually renders.

Target: `$ARGUMENTS` (default: `http://localhost:3000/` and the sections changed in this session).

## Rules (WCAG 2.2 AA)

| What | Minimum |
|---|---|
| Body text (< 24px, or < 18.66px bold) | **4.5:1** |
| Large text (>= 24px, or >= 18.66px bold) | **3:1** |
| Icons that carry meaning, input borders, focus rings, UI controls | **3:1** against adjacent color |
| Hover / focus / active / disabled-looking-but-clickable states | same as default state |
| Placeholder text that conveys info | 4.5:1 |
| Text over images or gradients | 4.5:1 at the WORST point under the text |

Decorative-only elements and truly disabled controls are exempt. Logos are exempt.

## Step 1: Before choosing colors, get the valid pairs (design time)

```bash
node .claude/skills/contrast-check/scripts/token-matrix.mjs           # passing pairs per background + traps
node .claude/skills/contrast-check/scripts/token-matrix.mjs --all     # include failing pairs
```

Only propose color pairs from the "AA body" list for normal text. "AA-large" pairs are for large text and icons only.
Known traps in this project (re-run the script; tokens may change):
- `coral` on white/surfaces fails (2.85). Coral is NEVER text on light backgrounds.
- `white` on `coral` fails (2.85). Use `ink`/`text` on coral instead.
- `coral` on `navy` is 4.27: large text or icons only, never small text or **hover text**.
- `link` on `surface-strong`/`navy-soft` drops below 4.5.

## Step 2: After building, measure the real page (verification)

Dev server must be running (`bun run dev`; check with `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000`).

```bash
# whole page, desktop + mobile, including hover states of links and buttons
node .claude/skills/contrast-check/scripts/contrast-audit.mjs http://localhost:3000/ --hover

# one section only
node .claude/skills/contrast-check/scripts/contrast-audit.mjs http://localhost:3000/ --scope "section.bg-navy" --hover

# dark mode (if the page supports it)
node .claude/skills/contrast-check/scripts/contrast-audit.mjs http://localhost:3000/ --dark

# machine-readable output
node .claude/skills/contrast-check/scripts/contrast-audit.mjs http://localhost:3000/ --json
```

Options: `--widths 1440,768,390` (default `1440,390`), `--scope "<css selector>"`, `--hover`, `--dark`, `--json`.
Exit code 1 means failures exist.

What it reports:
- **FAILURES**: measured ratio, required ratio, real fg/bg hex, font size/weight, the text, and the element path.
  The raw CSS color appears when alpha or color-mix is involved, so you can see why it failed.
- **MANUAL CHECK**: text over an image, video, or gradient. The script cannot know the pixels behind the text.
  For each one, take a screenshot, open it with Read, and judge the WORST area under the text. If in doubt,
  treat it as a failure.

If Playwright is missing: `npx -y playwright install chromium`.

## Step 3: Fix failures the right way

| Problem | Fix | Do NOT |
|---|---|---|
| Muted text too light (`text-white/60`, `text-ink/50`, `opacity-*`) | Use a solid token from the matrix (`ink-muted` on light, `footer-text` or `white` on navy) | Lower opacity further or "just darken it a bit" with a new hex |
| Accent color used as small text (coral) | Use `crimson` (light bg) or `white` (dark bg) for the text; keep the accent for a non-text detail if needed | Make the text bold to "help" (bold alone doesn't qualify unless >= 18.66px) |
| Hover color fails (e.g. `hover:text-coral` on navy) | Change the hover to a passing token, or switch the hover to underline/decoration | Leave it because "it's only on hover" |
| White text on coral button | `text-ink` on coral, or move the button to `bg-navy text-white` | Add a text shadow |
| Text over a photo | Solid panel behind the text, or a full overlay layer (e.g. `bg-navy/80`) checked at the brightest image area | Rely on a gradient that fades to transparent behind the text |
| Icon too faint | Icon uses `currentColor` of passing text | Separate pale icon color |
| Border of an input/control too light | Border must be >= 3:1 against its background | Use `line` (1.26 on white) for meaningful control borders |

After fixing, re-run Step 2 until FAILURES is empty and every MANUAL CHECK item has been judged.

## Step 4: Report

In the final message include:
- The command(s) run and the summary line (e.g. `Checked 75 elements: 75 pass, 0 FAIL, 1 manual`).
- Each fixed item: before ratio → after ratio, and the token pair used.
- Each manual-check item and the judgment made from the screenshot.

Never write "contrast looks good" without the measured numbers.
