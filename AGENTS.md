# AGENTS

## Purpose

Guidance for AI coding agents working in this repository.

## Read First

- Project overview and setup: [README.md](README.md)
- Generated registry warning: [src/**registry**/README.md](src/__registry__/README.md)
- Scripts and toolchain versions: [package.json](package.json)

## Tech Stack

- Next.js 16 App Router
- React 19 + TypeScript (strict)
- Tailwind CSS v4 + shadcn/ui

## Working Agreement

- Prefer small, focused edits and preserve existing style.
- Use the path alias pattern from TypeScript config, for example imports rooted at @/.
- Keep UI component usage consistent with the existing registry and component patterns.
- Update only files relevant to the task.

## Key Directories

- App entry and global layout: [src/app](src/app)
- Reusable demos/components: [src/components](src/components)
- Source-of-truth shadcn registry UI primitives: [src/registry/new-york-v4/ui](src/registry/new-york-v4/ui)
- Auto-generated registry artifacts: [src/**registry**](src/__registry__)

## Do Not Edit

- Files in [src/**registry**](src/__registry__) are generated. See [src/**registry**/README.md](src/__registry__/README.md).

## Common Commands

- Install dependencies: bun run install
- Start dev server: bun run dev
- Build production bundle: bun run build
- Run lint: bun run lint
- Auto-fix lint issues: bun run lint:fix
- Check formatting: bun run format
- Type check: bun run type-check

## Validation Before Finishing

- Run bun run lint
- Run bun run type-check
- If behavior changed, run bun run build

## Design Rules (HARD, NON-NEGOTIABLE)

These rules apply to every UI change: new components, redesigns, restyles, "small tweaks".
If a rule conflicts with a request, follow the request only if the user names the rule explicitly
("yes, add a left border here"). Otherwise the rule wins.

The goal: the site must look like a human designer made it for THIS brand, not like a generic AI/template output.
When in doubt, REMOVE decoration. Typography, spacing, and real content carry the design.

### 1. Borders and accent stripes

- NEVER use accent stripes: no `border-l-2/4/8`, `border-t-2/4`, `border-b-4` in a brand color on cards, callouts, quotes, list items, or headings.
- NEVER put a colored bar/line above or beside a heading (`before:` / `after:` underline bars, small 40px lines under titles).
- NEVER use gradient borders, glowing borders, or `ring-*` as decoration.
- Card borders: at most `border border-line` (1px, neutral). Prefer NO border plus a background change (`bg-surface-soft`) OR a border, never both plus a shadow.
- NEVER combine border + shadow + rounded-2xl + colored background on the same element.

### 2. Icons

- NEVER add an icon just to fill space. Every icon must carry meaning the text cannot (e.g. play, download, close, arrow in a link, chevron in accordion).
- NEVER put an icon inside a tinted square/circle badge (`bg-coral-soft p-3 rounded-xl` + icon) above card titles. This is the #1 AI tell.
- NEVER use Sparkles, Zap, Rocket, Star (as decoration), Wand, Brain, Lightbulb, Target, TrendingUp, ShieldCheck, CheckCircle bullets for marketing copy.
- NEVER put a checkmark icon in front of every list item. Use plain text or a real list.
- NEVER use emoji in UI.
- Icon size must match text line-height (16px with 14-16px text, 20px with 18-20px text). Icons are `currentColor`, not a separate accent color.

### 3. Buttons

- Max 2 button styles on a page: primary (solid) and secondary (outline or text link). No third "ghost gradient" variant.
- NEVER use gradient buttons, glowing buttons, buttons with shadows, or `rounded-full` pill buttons unless that style already exists in the codebase for that exact component.
- NEVER add an arrow icon to every button. Arrows only on links that navigate ("View all courses ->"), max one per section.
- NEVER put white text on coral `#ff6575` (2.85:1, fails). Primary buttons: white on `navy` (12.17:1) or `crimson` text/bg pairs that pass. Coral may be a button bg only with `ink #1a1a1a` text (6.11:1).
- Button height consistent site-wide (use existing button component sizes). No mixing h-9, h-10, h-11, h-12 in the same view.
- Button text: sentence case, 1-3 words, specific ("Enroll now", "Download syllabus"), never "Get Started Today!" / "Unlock your potential".

### 4. Hover and motion

- Hover = ONE property change only: color OR background OR underline. Never `hover:scale-105`, `hover:-translate-y-1`, `hover:shadow-xl`, `hover:rotate`, or combined effects.
- NEVER make whole cards lift/scale/glow on hover.
- Transitions: `transition-colors duration-150` max. No `transition-all`.
- NEVER add scroll-reveal fade-up animations to every section. Motion only where it explains something.
- NEVER use `animate-pulse`/`animate-bounce`/`animate-ping` for decoration.
- Respect `prefers-reduced-motion` for any animation that remains.

### 5. Color and contrast (WCAG AA, measured, not guessed)

- Use ONLY tokens from `src/app/globals.css` (`navy`, `crimson`, `coral`, `ink`, `ink-muted`, `surface-*`, `line`, etc.). NO new hex values, no `text-gray-500`, `bg-blue-50`, `text-slate-*` raw Tailwind palette.
- Body text: >= 4.5:1. Large text (>= 24px, or >= 18.66px bold) and UI controls/icons: >= 3:1.
- Known token pairs (measured):

  | Foreground | Background | Ratio | Allowed for |
  |---|---|---|---|
  | `ink-muted #676767` | `surface #fff` | 5.66 | body text |
  | `ink-muted #676767` | `surface-soft #f2f2f2` | 5.05 | body text |
  | `ink-muted #676767` | `surface-strong #e9eef3` | 4.85 | body text (minimum) |
  | `navy #20326a` | `surface #fff` | 12.17 | everything |
  | `white` | `navy #20326a` | 12.17 | everything |
  | `crimson #a82f2c` | `surface #fff` | 6.76 | text, links |
  | `link #046bd2` | `surface #fff` | 5.20 | links |
  | `footer-text #d9d9d9` | `navy` / `navy-dark` | 8.62 / 10.07 | footer text |
  | `success #1f7a4d` | `success-soft` | 4.66 | badges |
  | `warning #8a5a00` | `warning-soft` | 5.29 | badges |
  | `coral #ff6575` | `surface #fff` | **2.85 FAIL** | decoration only (shapes, large illustrations), NEVER text |
  | `white` | `coral #ff6575` | **2.85 FAIL** | NEVER |
  | `coral #ff6575` | `coral-soft #ffe9ec` | **2.46 FAIL** | NEVER |
  | `ink #1a1a1a` | `coral #ff6575` | 6.11 | text on coral bg |
  | `coral #ff6575` | `navy #20326a` | 4.26 | large text (>= 24px) / icons only, NOT small text or hover text |
  | `white` | `crimson #a82f2c` | 6.76 | **primary button** (light backgrounds) |
  | `white` | `crimson-dark #8f2623` | 8.50 | primary button hover |
  | `navy` | `surface #fff` (button on dark) | 12.17 | **primary button on navy/navy-dark** (`primaryOnDark`) |
  | `on-dark-muted #d9d9d9` | `navy` / `navy-dark` | 8.62 / 10.07 | muted text on dark (replaces every `text-white/60-90`) |
  | `coral #ff6575` | `navy-dark #18275a` | 4.99 | rare accent on dark only |
  | `white` | `whatsapp-strong #128c7e` | 4.14 | WhatsApp button icon (brand green `#25d366` gives 1.98: never with white) |
  | `crimson` | `navy` | **1.80 FAIL** | never put a crimson button on a navy section; use `primaryOnDark` |

- Color roles: **navy = trust/structure, crimson = primary action, coral = rare accent on dark only.**
- Use `Button` variants (`primary`, `primaryOnDark`, `outline`) instead of hand-rolled button classes.
- `Eyebrow` and `Text` have no coral or opacity tones; `tone='coral'` renders crimson for legacy callers.

- Any new color pair not in this table: compute the ratio and state it in your final message.
- NEVER put text on an image without a solid/overlay layer that guarantees contrast.
- NEVER use opacity to make text "muted" (`text-ink/60`, `opacity-70` on text). Use `ink-muted`.
- One accent color per section. Do not use navy + coral + crimson + star yellow all in one block.
- NEVER use gradients for backgrounds or text (`bg-gradient-*`, `bg-clip-text text-transparent`).

### 6. Layout and grids

- Two-column (left/right) sections: both columns MUST end at the same visual height at desktop width. Use `items-stretch` / `grid` with matching content, or deliberately align (`items-center` with the shorter side vertically centered). A column hanging 50px+ shorter is a bug.
- Images in 2-column layouts: use `h-full object-cover` inside a stretched cell so the image matches the text column height.
- NEVER default to 3 equal cards in a row. Choose the layout from the content (list, table, 2-up, asymmetric, single column).
- Card grids: all cards in a row are equal height (`grid` + `h-full` on card), titles clamp to the same number of lines, CTAs pinned to the bottom (`mt-auto`).
- NEVER add stat rows ("10K+ Students / 98% Success / 24/7 Support") unless the user provides real numbers.
- NEVER add eyebrow pills/badges above headings ("✨ New", "OUR SERVICES" in a rounded pill).
- Section vertical spacing consistent: use one scale (e.g. `py-16 md:py-24`) for all sections on a page.
- Content width: use the container tokens (`container-site`, `container-narrow`, ...). Paragraph line length max ~70ch.
- Alignment: pick left-aligned or centered per section and do not mix inside the section. Long text is ALWAYS left-aligned.

### 7. Typography

- Max 3 font sizes per section (heading, body, small). Max 2 weights per section.
- NEVER all-caps headings. All-caps only for tiny labels (<= 12px) with `tracking-wide`, max one per section.
- Headings: no gradient text, no highlighted word in a different color, no underline swoosh.
- Body text min 16px on desktop, 15px on mobile. Small text min 13px.
- Heading copy: plain and specific. NEVER "Unlock", "Elevate", "Empower", "Seamless", "Journey", "Transform your future", "Your path to success".

### 8. Shapes, shadows, decoration

- Radius: use tokens only (`radius-sm/md/lg/xl`). One radius per component type across the site.
- Shadows: `shadow-card` for resting cards at most. `shadow-float` only for real overlays (dropdowns, modals). No colored shadows.
- NEVER add blurred blobs, glassmorphism (`backdrop-blur` on cards), noise textures, grid-dot backgrounds, or floating decorative circles.
- NEVER add a "badge" in the corner of every card ("Popular", "New") unless the data says so.

### 9. Copy

- Use real content from the data/props. NEVER invent testimonials, statistics, partner logos, or feature claims.
- No placeholder lorem ipsum in committed code.
- No exclamation marks in UI copy.
- NEVER use em dashes (—) or en dashes (–) in UI copy or content files. Use a comma, colon, full stop, or "to" for ranges ("2 to 3 years").
- No AI-sounding filler: "Whether you're...", "In today's...", "Look no further", "Dive into", "Navigate the complexities", "Tailored to your unique needs", rule-of-three adjective lists.

### 10. Responsive and states

- Check 390px, 768px, 1280px, 1440px. Nothing overflows horizontally, no text smaller than the rules above.
- Every interactive element has a visible `focus-visible` style (outline/ring in `navy`), not removed.
- Tap targets >= 44x44px on mobile.

### Design Completion Checklist (MUST run before saying a design task is done)

Claude must run these and report results in the final message. A design task is NOT done until all pass.

1. Grep the changed files for banned patterns. Every hit must be removed or justified by an explicit user request:

   ```bash
   git diff --name-only | grep -E '\.(tsx|css)$' | xargs grep -nE \
     'border-[lrtb]-[2-8]|border-[lrtb]-(coral|navy|crimson)|hover:(scale|-?translate|shadow|rotate)|transition-all|bg-gradient|bg-clip-text|text-transparent|animate-(pulse|bounce|ping)|backdrop-blur|shadow-(lg|xl|2xl)|rounded-full.*px-|text-white.*bg-coral|bg-coral.*text-white|text-coral|(text|bg|border)-(gray|slate|zinc|neutral|blue|indigo|purple|violet|pink)-[0-9]|#[0-9a-fA-F]{3,6}\b|opacity-[0-9]+.*text-|text-[a-z-]+/[0-9]+|Sparkles|Zap|Rocket|Wand|Brain|Lightbulb|Target|TrendingUp|CheckCircle|uppercase'
   ```

   Also check copy in changed content/component files: `git diff --name-only | grep -E '\.(tsx?|mdx?)$' | xargs grep -nE '—|–|!\x27|!"|Unlock|Elevate|Empower|Seamless|Whether you|Look no further|Dive into'`

2. List every icon added/kept in changed files and justify each in one line (what meaning it carries). No justification = remove it.
3. Contrast is MEASURED, never guessed. Follow `.claude/skills/contrast-check/SKILL.md`: run
   `node .claude/skills/contrast-check/scripts/contrast-audit.mjs http://localhost:3000/<route> --scope "<section>" --hover`
   at 1440 and 390. 0 FAILURES required; every MANUAL CHECK (text over images) judged from a screenshot.
   Report the summary line and before → after ratios of anything fixed.
4. Run the app and screenshot each changed section at 1440px and 390px. Confirm:
   - two-column sections end at the same height (state the measured difference, must be < 16px),
   - card rows have equal-height cards with aligned CTAs,
   - no horizontal overflow on mobile.
5. Confirm hover states change only one property.
6. Run `bun run lint` and `bun run type-check`.
7. Final message includes a short "Design checklist" section with pass/fail for items 1-6. Do not claim done with any fail.

## Project-Specific Notes

- The default starter page imports components from [src/app/(delete-this-and-modify-page.tsx)](<src/app/(delete-this-and-modify-page.tsx)>).
- For new product work, replace that area with domain-specific app routes/components.
- Theme handling is wired in [src/app/layout.tsx](src/app/layout.tsx) via next-themes.
