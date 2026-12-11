---
name: redesign
description: Research-first redesign of a page or section of this site. Explores 50+ modern, trending, and domain-related websites (with real screenshots), proposes directions, produces wireframes, and WAITS FOR APPROVAL before touching any code. Use for any redesign, restyle, new section, or "make it look modern/premium" request.
argument-hint: <page or section to redesign, e.g. "home hero" or "popular courses section">
---

# /redesign: research → directions → wireframe → APPROVAL → build → verify

Target: `$ARGUMENTS`

This skill has HARD GATES. Do not skip phases. Do not edit anything under `src/` until the user
explicitly approves a wireframe in Phase 4 ("approved", "go", "build it", or picks an option and says to proceed).
All rules in `AGENTS.md` → "Design Rules (HARD, NON-NEGOTIABLE)" apply in every phase.

Working folder for this run: `.claude/design-research/<target-slug>/` (gitignored). Put screenshots, notes, and
wireframes there.

---

## Phase 0: Understand the business and the app (before ANY design thinking)

Design decisions must come from the business, not from trends. Reuse `.claude/design-research/_business.md` if
it exists and is less than 30 days old (re-check it quickly for changes); otherwise create it.

1. Read every file in `src/content/` (home, about-us, services, courses, navigation, contact, reviews, etc.),
   `src/app/layout.tsx` metadata, and the route tree in `src/app/` (site + admin).
2. Look at logos, photography, and imagery in `public/` to understand the existing visual identity.
3. Write `_business.md` covering:
   - **What the business is**: services, offers, partners (e.g. universities), locations.
   - **Who the audience is**: primary and secondary users (students, parents, partners), their countries and
     languages, how comfortable they are with English, devices (assume mobile-first unless shown otherwise),
     what they fear and what they need to trust.
   - **Business goals and conversions**: what a visitor should do (book a consultation, apply, WhatsApp, call),
     and where each CTA lives today.
   - **Trust assets that really exist**: reviews, student success stories, partner logos, accreditations,
     years of operation. Only list what is in the content/data; never invent.
   - **Brand personality** from existing tokens, logo, and copy (e.g. "trustworthy, warm, British, guidance-led").
     State 3 words it IS and 3 words it is NOT.
   - **Competitors/peers** to study in Phase 2 group C.
   - **The role of the target section** in the page and the business: what must a visitor understand or do
     after seeing it?
4. Show a 5–8 line summary to the user. If something important is unknown (e.g. main conversion goal),
   ask ONE short question; otherwise continue.

## Phase 1: Understand what exists (no browsing yet)

1. Find the route/component(s) for the target. Read them fully, plus the content file in `src/content/` that feeds them.
2. Read design tokens in `src/app/globals.css` (colors, radius, shadows, containers, fonts).
3. Screenshot the CURRENT section at 1440px and 390px (see "Screenshots" below; start the dev server with
   `bun run dev` if needed). Save as `before-1440.png`, `before-390.png`.
4. Write `current.md`: what the section must communicate, real content available (titles, counts, images),
   and a list of problems, each naming the AGENTS.md rule it breaks.

## Phase 2: Research (MINIMUM 50 sites, really visited)

Source list: [references/inspiration-sites.md](references/inspiration-sites.md). Pick sites from ALL four groups:

| Group | Minimum | What to look for |
|---|---|---|
| A. Design galleries (browse their featured/latest pages, then open individual sites) | 20 individual sites found via galleries | Current trends: layout, type, whitespace, imagery |
| B. Design systems / UI libraries / design guidance | 10 | Component anatomy, spacing scale, button/card/nav patterns, accessibility |
| C. Domain sites: UK universities, education agents, language schools, course platforms | 15 | How the best in THIS industry present courses, trust, applications, students |
| D. Best-in-class brand/product sites | 5 | Craft details: type pairing, rhythm, restraint |

How to visit:
- To find featured sites inside a gallery, use WebFetch on the gallery page.
- To SEE a site, take a screenshot and open it with Read. Visual judgment comes from screenshots, not HTML.
- Research is a lot of context. Split it across 3–4 parallel subagents (e.g. one per group). Give each agent: the
  target, the AGENTS.md design rules, the site list for its group, the screenshot command, and the log format
  below. Have each one write its rows to `research.md` sections and return only its top findings.
- Agents must APPEND their log row to `research-<group>.md` immediately after each site (never batch at the end),
  so an interrupted run keeps its findings. Before starting, read the existing file and skip sites already logged.
- If a site fails to load or blocks screenshots, log it as skipped and replace it with another. The 50 minimum
  counts successful visits only.

Log every site in `research.md`:

```
| # | Site | Group | Section/pattern studied | Steal (specific: measurements, structure, type) | Avoid (slop seen) |
```

"Steal" must be concrete ("headline 56/60 left-aligned, 12-col grid with image spanning 7, 96px section padding"),
never vague ("clean and modern").

Then write a **Synthesis** at the bottom of `research.md`:
- 5–8 recurring patterns that the best sites share and that fit this section + brand tokens.
- 5 patterns that look trendy but are slop or wrong for this brand (with reason).
- What the domain leaders (group C) do that we currently miss.

## Phase 3: Directions → STOP

Present 3 clearly different directions in chat (not code). For each:
- Name + one-sentence idea.
- 3 reference sites from research (URLs) that justify it.
- Layout principle (grid, alignment, how columns balance in height).
- Typography (sizes/weights from existing fonts only).
- Color usage using ONLY existing tokens, with contrast ratios for each text/background pair, taken from
  `node .claude/skills/contrast-check/scripts/token-matrix.mjs` (include hover colors).
- What content it uses (real data only), what it removes.
- Risk/trade-off.

**STOP. Ask the user to pick a direction (or mix). Do not continue until they answer.**

## Phase 4: Wireframes → STOP (APPROVAL GATE)

For the chosen direction, write `wireframe.md` and show it in chat:
- ASCII wireframe at **desktop 1440px** and **mobile 390px**.
- Annotate: container token, column split (e.g. 5/7), gaps and section padding in px, alignment, which content
  goes in each box (real field names from `src/content/...`), what happens on hover (one property only), and
  where focus states go.
- For any left/right layout, state explicitly how both columns end at the same height.
- If there are 2 viable layouts inside the direction, show both as A/B.
- List the components that will be created or changed, file by file.

**STOP. Ask: "Approve this wireframe (A or B), or tell me what to change?"**
Iterate on the wireframe as many times as needed. Do NOT write code during iteration.
Only an explicit approval moves to Phase 5.

## Phase 5: Build

- Implement exactly the approved wireframe. If something must deviate, stop and ask.
- Use existing components from `src/registry/new-york-v4/ui` and existing patterns. Path alias `@/`.
- Tokens only. Never edit `src/__registry__/`.
- The PostToolUse hook will report banned patterns after each edit. Fix every hit (or justify it only if the
  user explicitly requested that pattern).

## Phase 6: Verify (all must pass before saying "done")

1. Run the full **Design Completion Checklist** in `AGENTS.md`, including the `/contrast-check` runtime audit
   (`contrast-audit.mjs <url> --scope "<section selector>" --hover`) until it has 0 failures.
2. Screenshot after at 1440px and 390px (`after-1440.png`, `after-390.png`). Compare with the wireframe and the before shots.
3. Fresh-eyes review: spawn a subagent with NO conversation context. Give it only the after screenshots,
   `AGENTS.md`, and 3 reference screenshots from the chosen direction. Ask it to list everything that looks
   AI-generated, template-like, misaligned, or low-contrast. Fix what it finds that is valid.
4. `bun run lint`, `bun run type-check`, and `bun run build`.

## Phase 7: Report

Final message:
- Before/after screenshot paths (full absolute paths).
- Direction chosen + the 3 references it drew from.
- Design checklist table (pass/fail per item).
- Anything deliberately left out and why.

---

## Screenshots

Use the Playwright CLI (if browsers are missing, run `npx playwright install chromium` once):

```bash
npx playwright screenshot --viewport-size=1440,900 --full-page --wait-for-timeout=2500 "<url>" "<out>.png"
npx playwright screenshot --viewport-size=390,844 --full-page --wait-for-timeout=2500 "<url>" "<out>-mobile.png"
```

To capture ONE section (and print its size, useful for comparing column heights), use the bundled script:

```bash
node .claude/skills/redesign/scripts/shot.mjs "<url>" "<out-prefix>" --selector "<css selector>" --widths 1440,390
```

For research, a viewport (non-full-page) shot of the hero plus one full-page shot is enough per site.
Very tall full-page shots are hard to read; crop by scrolling or use the viewport shot when needed.
Open screenshots with the Read tool to actually look at them.
