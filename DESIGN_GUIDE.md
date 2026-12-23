# Reva Gratias: design guide

How the site is designed and why, written by the designer for the people who will maintain it. Every component has an *idea* (the user problem it solves) and *notes* (how it works).

## 1. Research: what the market leaders do (read 23 Dec 2026)

Text of the home pages of **JLL India** and **Knight Frank India** was read; page layout and visuals were not seen (only text), so the visual conclusions are inferences.

| What they do | Why it is a weakness we can beat |
|---|---|
| Rotating hero carousels with stock photography ("Slide 1 of 4") | Carousels hide most messages; photos of offices say nothing specific. |
| Mega-menus with 6 to 12 top-level items, ending in "Contact us" | Visitors must already know the firm's vocabulary to find themselves. |
| A grid of 10 to 12 services with the same weight | No guidance on which one applies to *me*. |
| Plain stat blocks ("30+ years, 2000+ experts") | Claims without proof you can touch. |
| "Insights" lists as the only evidence of thinking | Thinking is described, never demonstrated. |
| Long contact form with six fields | Friction at the moment of highest intent. |

**Opportunity.** A boutique cannot out-spend them on photography, so the site should *show competence instead of claiming it*: tools you can use, numbers you can move, and a short path from a problem to a person.

## 2. Principles

1. **Show, do not claim.** Every major section contains something the visitor can operate.
2. **One path, many doors.** The visitor is always at most one tap from "Book a consultation", but is never pushed.
3. **Calm by default, bright on purpose.** The only saturated colour is lime, and it marks "look here" or "press here". Nothing else shouts.
4. **Honest data.** All numbers are labelled as samples until real ones replace them.
5. **Fast and accessible.** No JavaScript is needed to read the page; motion respects reduced-motion settings; colour contrast is machine-checked (axe) in both themes.

## 3. Colour and type

**Palette: "Pine and Lime".** No beige or cream, and no blue.

| Token | Dark | Light | Role |
|---|---|---|---|
| `--bg` | `#05110d` pine-black | `#f1f6f3` cool mist | Page |
| `--surface` / `--surface-2` | `#0a1d17` / `#102b23` | `#ffffff` / `#e3ece7` | Cards, bands |
| `--ink` / `--muted` | `#e9f5ee` / `#8da79b` | `#0a1a14` / `#4a6157` | Text |
| `--brass` (text accent) | `#c9f25b` lime | `#0b6b49` deep green | Links, numbers |
| `--brass-fill` / `--lime` | `#c9f25b` | `#bdeb3c` | Fills, glows, progress |
| `--primary` | `#c9f25b` | `#0a2a21` pine | Main buttons |
| `--signal` | `#ff7a59` | `#e5502e` | Reserved for warnings (rarely used) |

Why: real estate and capital both read as *land and growth*, and green does that without the cliché of finance-blue. Pine is dark enough to feel serious; lime is the "signal" that gives the brand a recognisable spark. In light mode lime is used only as a fill, and the text accent switches to a deeper green so contrast stays above 4.5:1.

**Type.** Display: *Bricolage Grotesque* (a characterful grotesque with tight tracking: confident, modern, not the usual serif of consulting sites). Body: *Inter* (neutral and highly legible at small sizes).

## 4. Page structure (home)

Order follows the visitor's questions: *What is this? Can I trust it? Is it for me? Where do I start? How does it work? Show me.*

1. **Dark hero stage** answers "what is this" in one sentence.
2. **Market ticker** proves the firm lives in the numbers.
3. **Clients row** and **stats** give quick trust.
4. **Services bento** answers "what do you do".
5. **Compass** answers "which one is for me".
6. **Why us** and **process rail** answer "how is it different, how does it work".
7. **Impact Replay**, **Estate Index**, **Calculator** are the proof, as things you can operate.
8. **Testimonials**, **insights**, **FAQ**, **final call to action** close the page.

## 5. Components, one by one

### New in this redesign

**Dark hero stage** (`app/page.tsx`, `hero-stage.tsx`). *Idea:* a strong first impression that is identical in light and dark mode, so the brand never looks washed out. The stage always uses the dark palette (by re-applying the `dark` class locally), with two soft glows (lime and emerald) and a faint grid. *Notes:* the headline reveals word by word with CSS only; the pointer moves the glow and the skyline layers (mouse only, disabled for reduced motion).

**Interactive skyline** (`skyline.tsx`). *Idea:* the five services *are* five towers, so the hero explains the firm's structure and doubles as navigation. Hover, focus or tap a tower to preview a service; click to open. On touch screens the first tap previews and the second opens, so nobody lands on a page by accident. A growth line draws itself across the towers. In the dark stage the windows light up.

**Market ticker** (`market-ticker.tsx`). *Idea:* a calm, always-moving strip of the latest index readings (rent, vacancy, yield by city). It signals "we work with live-feeling data" without asking for attention. *Notes:* rendered on the server, CSS-only motion, pauses on hover, hidden from screen readers because the full chart is available below. Labelled "Sample index".

**Stats row** (`reveal.tsx` Counter). *Idea:* big numbers anchor trust at a glance; they count up once when scrolled into view. A lime rule on the left gives them a ledger feel.

**Services bento** (`cards.tsx` ServiceCard with `wide`). *Idea:* two lead services get double-width cards with three concrete deliverables; the other three are compact. Unequal sizes create hierarchy and rhythm; equal grids make everything look equally important. *Notes:* the pointer-following spotlight and gentle tilt (`spot.tsx`) work on fine pointers only.

**Compass** (`compass.tsx`). *Idea:* most visitors arrive with a problem, not a service name. Three questions (who you are, what is wrong, how soon) lead to **one** recommendation with a reason and a matching action ("Book a call this week" or "Read how we work first"). It removes choice paralysis and gives the sales team a warmer lead. *Notes:* a plain decision map in code (editable in one file); keyboard accessible; a visible progress tracker and "Start again".

**Process rail** (`page.tsx`, `globals.css`). *Idea:* a vertical line fills with lime as the visitor scrolls, so the four steps feel like a journey with a start and an end. *Notes:* uses CSS scroll-driven animation where the browser supports it; otherwise the line is simply full.

**Impact Replay** (`impact-replay.tsx`). *Idea:* case studies are usually a paragraph and three percentages. Here the visitor picks an engagement and drags a slider from "Day zero" to "Month 18", and every metric moves from where the client started to where they ended. Proof you can feel. *Notes:* sample numbers, labelled as illustrative; bars turn lime only when a metric has improved; the slider is a native range input, so it works with keyboard and screen readers.

**Mobile booking bar** (`sticky-cta.tsx`). *Idea:* on phones the header button scrolls away. A slim bar appears after the first screen and hides near the page end and on the contact page.

### Carried over (restyled with the new palette)

**Header** (`header.tsx`): sticky, with a Services dropdown on desktop and a full-screen menu on mobile (rendered outside the blurred header so it cannot be cropped); closes on navigation and Escape; locks page scroll while open. **Search button** opens the **command palette**.

**Command palette** (`command-palette.tsx`): Ctrl/Cmd+K or "/" opens a search over pages, services and articles. *Idea:* power users and impatient visitors skip menus. Arrow keys, Enter, Escape, focus returns where it came from.

**Theme toggle** (`theme-toggle.tsx`): remembers the choice, follows the system by default, and is applied before first paint so there is no flash.

**Estate Index** (`estate-index.tsx`, data in `data/index.ts`): pick a city and a measure (rent, vacancy, yield) and scrub through eight quarters on a chart. *Idea:* thought leadership you can play with. Sample data.

**Yield and IRR calculator** (`roi-calculator.tsx`, `lib/roi.ts`): sliders for price, rent, debt and hold period give yield, debt cover and levered IRR live. *Idea:* a free, useful tool that shows the firm's underwriting logic. Also on its own page.

**Testimonials** (`testimonials.tsx`), **Insights cards and explorer** (`cards.tsx`, `insights-explorer.tsx`), **FAQ** (`faq.tsx`, native `details` so it works everywhere), **newsletter** and **contact form** (`contact-form.tsx` with a server route; sample, not wired to email), **reading progress bar** (`reading-progress.tsx` on articles), **footer**, **logo**, **icons**, and the layout primitives in `ui.tsx` (Container, Eyebrow, Heading, Button, Card, PageHero, CtaBand).

## 6. Accessibility and quality checks

Playwright (driving the system Chromium) plus axe-core run `node e2e/run.mjs` against every page in light and dark, desktop and phone sizes: 892 checks, 0 problems at the time of writing. They cover colour contrast, the mobile menu, search, the Compass flow, Impact Replay values, the ticker, the booking bar, horizontal overflow, and a "no warm or beige background" check. **Not tested:** real phones, Safari and Firefox, screen readers by ear, or load speed on a slow network.

## 7. Known limits and next steps

- All copy, numbers, clients and testimonials are dummy content; replace with real material.
- No photography yet. When real photos exist (a founder portrait, a building the firm has advised on), add them to the About page and to case studies; avoid generic stock.
- The contact form is not wired to email or a CRM.
- The site is not deployed and is not in version control remotely.
- Possible additions: a real downloadable market report gated by email, a team page with individual partner profiles, case-study detail pages, and Hindi or Arabic versions for the Dubai office.
