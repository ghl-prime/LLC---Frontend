# London Language Club - Migration Plan (Phase 0 audit)

Source package audited: `../htmls-copys/` (8 exported Stitch screens, `london_language_club_design_system.md`,
2 logo files, 8 reference screenshots of the live site).

> **Package shape vs. brief.** The brief describes `screens/`, `components/`, `images/`, `uploads/` and a
> standalone `tailwind.config.js`. The actual export is flatter: each screen is `london_language_club_<page>/code.html`,
> the Tailwind config is inlined in every page (`<script id="tailwind-config">`, byte-identical across all 8 files),
> the logos are embedded as base64 and also shipped as `logo_b08042.png/` and `llc_logo_white_e6408b.webp/`, and
> there is no `images/` folder - all photography is hot-linked from `lh3.googleusercontent.com/aida/...`.

---

## 1. Page inventory

| Source file                                         | Route                 | Notes                                       |
| --------------------------------------------------- | --------------------- | ------------------------------------------- |
| `london_language_club_home/code.html`               | `/`                   | 1200px container, unique hero + 12 sections |
| `london_language_club_about/code.html`              | `/about-us`           | 1040px container                            |
| `london_language_club_courses/code.html`            | `/courses`            | 30-item directory + sidebar                 |
| _(derived from Home cards + Courses directory)_     | `/course/[name]`      | 31 courses, SSG via `generateStaticParams`  |
| `london_language_club_medical_foundation/code.html` | `/medical-foundation` |                                             |
| `london_language_club_services/code.html`           | `/services`           |                                             |
| `london_language_club_blog/code.html`               | `/blog`               | 6 article cards + pagination                |
| `london_language_club_career/code.html`             | `/career`             |                                             |
| `london_language_club_contact/code.html`            | `/contact`            | contact form                                |

## 2. Section breakdown (top → bottom; TopBar, Header and Footer are shared on every page)

**Home** - Hero (520px, library photo, check icon + "Lack Of Guidance", mute button) → Intro headline band →
About (left: eyebrow/heading + advisors photo with 3 overlaid progress bars 95/99/98%; right: lead, 2 feature tiles,
collab photo, 2 feature tiles, "More About Us") → Stats banner (navy, 1,000+/15+/50+/8+) → Study Flexibly (6 subject
links + brand video card with player bar) → Our Key Services (6 tiles) → Courses grid (6 cards + "Explore Subjects")
→ We Speak Your Language (16 pills) → Why Students Choose LLC (graduate banner) → Find Out More About Us (4 video
shorts + "See More Videos") → Life at LLC (5-photo carousel, arrows, dots) → Testimonials (Google summary card +
3 review cards with arrows) → Free Consultations CTA.

**About Us** - Page hero → 2×2 feature matrix + overview & support email → Mission & Vision (4 stats, crest card,
mission/vision cards) → Student Portfolio (3 bullets + photo) → Geographic Coverage navy panel → Career Opportunity
(video + copy + Apply Now) → Our Unique Approach (4 cards) → Quality Assurance (copy + 4 stats + video) → FAQ
(5 items) → CTA.

**Courses** - Page hero → "Discover Courses…" header → search + 30-course directory (8 cols) | Contact Details +
Reach Out cards (4 cols) → CTA.

**Course detail (new)** - Page hero (course title) → overview (image, category, duration, description, LLC support
checklist reused verbatim from Services) | Contact/Reach-Out sidebar reused from Courses → related courses grid → CTA.

**Medical Foundation** - Hero (380px, left-aligned) → overlapping 4-stat card → Who Is This Programme For? (5 tiles +
photo) → Why Choose LLC (4 tiles + navy tile) → Core Modules (7) → Progression Pathways (6) → Partner Medical Schools
intro → Entry Requirements (3 lists) → Step-by-step journey (5 steps + CTA) → Location/Duration/Study-mode strip →
Student Experience (2×5 list) → Ready To Start CTA (2 buttons) → CTA.

**Services** - Page hero → Intro heading + Partnering With Leading UK Institutions (photo + 2 features) → Contact
strip (call/email/form) → We Speak Your Language → Document Verification (4 cards) → Application Submission (video +
checklist) → Mock Interviews & Test Guidance (3 photo cards) → CTA.

**Blog** - Page hero → split header → 3×2 article grid → pagination → CTA.

**Career** - Page hero → "We Are recruiting!!!" ticker strip (6) → navy contact card | Join Our Growing Team card → CTA.

**Contact** - Page hero → navy contact card | contact form card → CTA.

## 3. Shared components

| Component                                                                                                      | Used by                                                        | Location                        |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------- |
| `TopBar`, `Header`, `MobileNav` (Sheet), `Footer`, `WhatsAppWidget`, `Container`, `ChromeContainer`, `NavLink` | all                                                            | `components/layout/`            |
| `PageHero` (260px banner)                                                                                      | About, Courses, Course detail, Services, Blog, Career, Contact | `components/shared/`            |
| `CtaBanner` ("We Offer Free Consultations": faded library backdrop, two-weight heading, student photo)         | all                                                            | `components/shared/`            |
| `SectionHeader` (centered / split)                                                                             | most sections                                                  | `components/shared/`            |
| `CourseCard`                                                                                                   | Home, Course detail                                            | `components/shared/`            |
| `LanguagePillsGrid` + `FlagIcon`                                                                               | Home, Services                                                 | `components/shared/`            |
| `FaqSection` (shadcn Accordion)                                                                                | About                                                          | `components/shared/`            |
| `FeatureTile`, `StatBlock`, `VideoFrame`, `VideoShortCard`, `ContactInfoCard`, `CourseContactAside`            | multiple                                                       | `components/shared/`            |
| `Heading`, `Text`, `Eyebrow`                                                                                   | everywhere                                                     | `components/shared/typography/` |

## 4. Design tokens

From the inlined `tailwind.config.js` + `DESIGN.md`, re-pointed to the brief's mandatory brand values:

| Role                                                       | Export value | Next.js token                                | Value                                         |
| ---------------------------------------------------------- | ------------ | -------------------------------------------- | --------------------------------------------- |
| Primary navy (`light-primary`)                             | `#1E2B58`    | `--color-navy`                               | `#1B285A`                                     |
| Dark navy (`brand-navy-dark`)                              | `#162044`    | `--color-navy-dark`                          | `#131D42`                                     |
| Deep text (`light-on-surface`)                             | `#1B1B1F`    | `--color-ink`                                | `#141D3F`                                     |
| Muted text (`on-surface-variant`)                          | `#45464F`    | `--color-ink-muted`                          | `#45464F`                                     |
| Coral (`light-secondary`, `brand-coral`, `dark-secondary`) | `#FF6575`    | `--color-coral`                              | `#FF6575` (unchanged)                         |
| Surface                                                    | `#FFFFFF`    | `--color-surface`                            | `#FFFFFF`                                     |
| Soft card surface (`surface-container-low`)                | `#F5F6F8`    | `--color-surface-soft`                       | `#F5F6FA`                                     |
| Alternating band                                           | `#F5F6F8`    | `--color-surface-alt`                        | `#F7F8FC`                                     |
| Hover surface (`surface-container`)                        | `#ECEEF3`    | `--color-surface-strong`                     | `#ECEEF3`                                     |
| Border (`outline-variant`)                                 | `#E2E5EC`    | `--color-line`                               | `#E2E6F0`                                     |
| Link blue / star gold / WhatsApp / on-WhatsApp             |              | `link` / `star` / `whatsapp` / `on-whatsapp` | `#2563EB` / `#F59E0B` / `#25D366` / `#091845` |

- **Spacing:** gutter-xs 4 · sm 8 · md 16 · lg 24 · xl 32 · section-sm 48 · section-lg 64 · page-margin 24 → mapped
  1:1 onto Tailwind's 4px scale (`1, 2, 4, 6, 8, 12, 16, 6`).
- **Radii:** sm 4 · DEFAULT 6 (`rounded-control`) · md 8 · lg 12 · xl 16 · 2xl 16 · full.
- **Shadows:** Tailwind v3 `shadow-sm` / `shadow-md` / `shadow-lg` re-declared as `shadow-card` / `shadow-raised` /
  `shadow-float` so Tailwind v4's renamed scale doesn't shift them.
- **Motion:** state-change 150ms ease-out; card-hover 200ms `cubic-bezier(0.2,0,0,1)`.
- **Breakpoints:** Tailwind defaults (sm 640, md 768, lg 1024) - identical to the export.
- **Containers:** 1200 (`wide`, Home), 1040 (`site`, sub-pages), 960 / 920 / 820 / 780 / 680 for narrow bands.

## 5. Typography audit → Typography System roles

| Export token          | px / line-height / tracking / weight | Role utility                      | Family            |
| --------------------- | ------------------------------------ | --------------------------------- | ----------------- |
| display-lg (+ mobile) | 48/56/-0.5/700 → 32/38/-0.25         | `type-display`                    | Plus Jakarta Sans |
| display-md (+ mobile) | 36/44/-0.25/700 → 28/34              | `type-h1`                         | Plus Jakarta Sans |
| headline-lg           | 28/36/-0.2/700                       | `type-h2`                         | Plus Jakarta Sans |
| headline-md           | 22/30/0/700                          | `type-h3`                         | Plus Jakarta Sans |
| title-md              | 16/24/0/600                          | `type-h4`                         | Plus Jakarta Sans |
| title + label-lg      | 14/20/0/600                          | `type-h5`                         | Plus Jakarta Sans |
| body-lg               | 16/26/0/400                          | `type-lead`                       | Inter             |
| body-md               | 14/22/0/400                          | `type-body`                       | Inter             |
| body-sm               | 12/18/0/400                          | `type-small`                      | Inter             |
| label-lg              | 14/20/0/600                          | `type-button`                     | Plus Jakarta Sans |
| label-md              | 13/18/0/500                          | `type-nav` (also large eyebrow)   | Plus Jakarta Sans |
| label-sm              | 12/16/0.2/500                        | `type-label` (also small eyebrow) | Plus Jakarta Sans |
| mono-sm               | 12/16/0/400                          | `type-mono`                       | JetBrains Mono    |

## 6. JavaScript behaviours

| Behaviour                            | Export state                                     | Implementation                                                                                                                                 |
| ------------------------------------ | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| FAQ (About)                          | native `<details>`, icons never change           | shadcn `Accordion` (single, collapsible), animated, rotating icons                                                                             |
| Video players / shorts               | static thumbnails with fake controls, no sources | `VideoFrame` / `VideoShortCard`: open a shadcn `Dialog` with a YouTube embed when an ID is supplied, otherwise link to the LLC YouTube channel |
| Life at LLC carousel, Google reviews | dead arrows + dots                               | shadcn `Carousel` (Embla) with working arrows + dots                                                                                           |
| Mobile navigation                    | **missing** (nav is `hidden lg:flex`)            | shadcn `Sheet` hamburger menu                                                                                                                  |
| Course search                        | no-op input                                      | client-side filter of the directory                                                                                                            |
| Contact form                         | no handler                                       | react-hook-form + zod validation, hands off to the visitor's email client (`mailto:`)                                                          |

## 7. Course data (`content/courses.ts`)

31 courses: 30 from the Courses directory + "Tourism and Events Management (FdA)" which only appears on Home.
The 6 Home cards supply `image`, `description`, `duration`; the other 25 only have a title in the source.
`highlights` and `curriculum` do **not** exist anywhere in the export - fields are typed and rendered when present,
left empty rather than invented. Categories reuse the Home "Study Flexibly" subject names, plus Hospitality & Tourism,
Law, Construction and Foundation.

## 8. Assets

| Source                                                       | Destination                                                                                                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `logo_b08042.png/screen.png`                                 | `public/images/brand/logo-b08042.png`                                                                                                                        |
| `llc_logo_white_e6408b.webp/screen.webp` (actually PNG data) | `public/images/brand/llc-logo-white-e6408b.webp` (re-encoded to real WebP)                                                                                   |
| 42 `lh3.googleusercontent.com/aida/...` photos               | `public/images/{shared,home,about,courses,medical-foundation,services,blog,career,contact}/*.jpg` - see `scripts/generate-placeholders.mjs` for the full map |

The `aida` URLs are **auth-gated** (they 302 to a Google sign-in page), so they cannot be downloaded or hot-linked
in production. Branded placeholder JPGs are generated at the final paths; swap in the real photos with the same
filenames.

## 9. Bugs & issues found → planned fix

1. No mobile navigation below 1024px → `Sheet` menu.
2. All nav/footer links are `#anchors` → real routes; active state derived from the URL (header + footer).
3. Coral buttons on navy use `hover:bg-brand-coral` (= same colour) → no visible hover; fixed with a white hover.
4. No focus-visible styles on any link/button → global brand focus ring.
5. Carousel arrows/dots, video controls, search and form are non-functional → see §6.
6. About "Mission & Vision" and "Quality Assurance" stats show counter-animation residue (`0+`, `1+`, `36+`,
   `153+`) → render the final values from Home (1,000+ / 15+ / 50+ / 8+).
7. Inconsistent chrome data: Blog/Career/Contact use `+442071836569` and a different Company/VAT number in the
   top bar and footer → unified to the Home values in `site-config.ts` (page-body contact cards stay verbatim).
8. Blog page has no WhatsApp widget; widget label differs between Home and other pages → widget on every page,
   label preserved per page.
9. `whitespace-nowrap` titles in About matrix, Services card and Medical stats overflow at 360px → wrap on mobile.
10. About matrix `grid-cols-2` and 4-col stat rows are cramped at 360px → stack/2-col on mobile.
11. Hero `h1` + 48px icon row can overflow at 360px → shrink icon on mobile.
12. Footer legal links point nowhere → external links to the live site (flagged for confirmation).
13. Home "NCUK Foundation" nav link has no page in the export → removed from navigation.

## 10. Third-party embeds / scripts

None in the export besides the Tailwind CDN and Google Fonts (replaced by Tailwind build + `next/font`). The
WhatsApp "chat widget" is a plain link → `https://wa.me/…`. No analytics, maps or chat scripts to port.
