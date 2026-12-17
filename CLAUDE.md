# CLAUDE.md

Skillvue's marketing site (skillvue.ai). Content-heavy Next.js **App Router**
app, bilingual EN/IT — almost all work here is adding or editing marketing
pages, not building infrastructure.

## Commands

```bash
npm run dev          # localhost:3000
./harness/init.sh    # every gate, then the build — this is the check
npm run check:build  # the build gate alone: next build, and a warning fails it
```

There is no lint and no test framework. The gates are small `node:assert`
scripts in `scripts/`, one per `check:*` entry in `package.json`.
`scripts/gates.mjs` derives the list from those entries, so `init.sh` and CI
(`.github/workflows/ci.yml`) cannot disagree about it. Adding a gate means
adding a `check:*` script — nothing else.

## Stack

Next.js 16 (App Router, `app/`, `proxy.ts`) · React 19 · Tailwind 3 ·
next-intl 4 · TypeScript with `strict: false` but `strictNullChecks: true`.
**No file carries `// @ts-nocheck` any more — don't add one.** Deployed on
Vercel from `main`.

`components/ui/` holds the house primitives — `Button`, `Reveal`, `HeroVideo`,
`IconTile`. Reuse them rather than writing a second version.

## The shape of a page

Every route is a directory under `app/[locale]/`, holding three files:

```
app/[locale]/customers/adr/
  page.tsx              server. The same file on every route, only ROUTE changes.
  body.tsx              the page.
  opengraph-image.tsx   hands the route id to ogFor() in i18n/og-card.tsx.
```

`page.tsx` does the three things only the server can: `generateMetadata` calling
`buildMetadata(routeId, locale)`, a `NextIntlClientProvider` narrowed to the
route's namespaces with `messagesForRoute(ROUTE, locale)`, and
`<JsonLd routeId={ROUTE} locale={locale} />`. **Do not widen that provider.** One
rendered without `messages` inherits the entire catalogue (~600 KB per locale)
and serializes it into every document. The one page.tsx that differs is
`resources/insights/[slug]` — the only dynamic route, with
`generateStaticParams` over `data/whitepapers.ts`.

`body.tsx` is a **server component unless it needs the client** (hooks, event
handlers, browser APIs, framer-motion). The blog articles read copy with
`getTranslations` and ship no JS; interactive pages open with `'use client'`.
`npm run check:client` decides, not taste — `--fix` inserts a missing directive.

`opengraph-image.tsx` and `<JsonLd>` are both per-route by construction and
cannot be inherited from a layout, so `check:routes` fails on a route that
lacks either — without them the page shares as a blank rectangle and tells
Google nothing about itself.

## The route registry — `i18n/routes.json`

One entry per route, and everything derives from it: the URL in each locale, the
Italian slug, the 308 from the old slug, the canonical, the hreflang cluster,
the sitemap. There is no second list to keep in step.

```json
{ "id": "customers/adr", "paths": { "en": "/customers/adr", "it": "/clienti/adr" } }
```

- `id` — stable, independent of either slug. It is also the message namespace
  (`customers.adr`) and the argument to `buildMetadata`.
- `paths` — the URL per locale, **without** the `/it` prefix. A missing locale
  means the route has no content there, and its page 404s in that language
  rather than serving the other one.
- `canonicalOf` — set when the route is an alternate cut of another
  (`customers/eataly-2`). It keeps its URL, canonicalises to the base, and stays
  out of the sitemap.
- `noindex` — set on pages that must not be found by search (the `/demo`
  dashboards, reached only through a link sent to a prospect).

The directory under `app/[locale]` is the **English** path (or the Italian one
where there is no English). next-intl rewrites the other URL onto it.

**Adding a route means adding it here.** `npm run check:routes` fails otherwise,
and it also fails if the page has no title, or if two pages share one.

## Copy — `messages/{en,it}.json`

Zero hardcoded copy, and `npm run check:hardcoded` is what makes that a fact
rather than a claim. Every string is in the catalogue under the route's
namespace, read with `useTranslations` in a client component or
`getTranslations` on the server. The one exception is a name — a company, a
person — listed in `NAMES` in `scripts/check-hardcoded.mjs`. Never a sentence.

- A namespace is a route id, `common` (every page) or `shared.<name>` (the
  pages that ask for it). Keys are camelCase identifiers, never sentences.
  `check:messages` enforces both.
- **Italian apostrophes: curly `’`, never straight `'`.** Before `<` or `{` a
  straight quote is an ICU escape — `l'<b>x</b>` renders the tag as visible text
  with the apostrophe swallowed. `check:messages` fails on it.
- Inline markup goes through `t.rich` with ICU tags (`<b>`, `<span>`), never
  with attributes and never as HTML in the string.
- `en` and `it` must hold the same keys and the same array shapes
  (`check:messages`), and an Italian value may not still be the English one
  (`check:untranslated`).
- A key no page renders any more is dead copy: delete it in the same change
  that stops rendering it — **except during the light-theme work**, where copy is frozen
  (see "Copy freeze" under Design system).

## Adding content

Every case below also needs `meta.title` and `meta.description` in both locales
if it adds a route.

**A customer story.**
1. `app/[locale]/customers/<slug>/` — copy an existing trio.
   `europ-assistance` is the reference structure: Hero → Context → Challenge →
   Objectives → Solution → Results → Vision → Related.
2. Copy under `customers.<slug>` in both catalogues.
3. The route in `i18n/routes.json` (Italian slug `/clienti/<slug>`).
4. Register it in `components/customers/ExploreStories.tsx` (`allStories`) —
   the filters on `/customers/customer-stories` derive from that array, and a
   story missing from it is a page nothing links to.
5. Assets in `public/logos/`, AVIF for the card background.

**An insight (whitepaper) or a one-pager.** An entry in `data/whitepapers.ts`
or `data/onepagers.ts` — structure only: slug, dates, filters, covers, HubSpot
form GUIDs or PDF path. The copy goes under `resources.insights` keyed on the
slug. Insights are served by the one dynamic route, so there is no new
directory and no registry entry. Covers in `public/covers/`, AVIF.

**A blog article or newsletter.** The route trio under `app/[locale]/blog/`,
the route in the registry, and the card: an article at the top of
`ALL_ARTICLES` in `components/blog/articles.ts` (newest first), a newsletter in
`NEWSLETTERS` in `app/[locale]/blog/body.tsx`, with its card copy under
`blog.articles.<id>`. Covers in `public/covers/`, AVIF, 16:9 and about 1650px
wide: the article's hero shows the same file through `coverOf(id)`.

**A demo dashboard.** Data in `data/demo/`, route marked `noindex`.
`check:demo-anonymity` fails on any personal data — names, store codes,
individual records — so aggregate before it enters the repo.

The sitemap, the hreflang tags, the share card, the structured data and the
language switcher need no edit beyond the steps above.

## Design system

Pages were brought to one standard (#183, #194, #195). Match it; don't
reintroduce per-page variants.

**Copy freeze for the light-theme work (interim, and the body-background
branch that follows it).** The theme work changes no copy at all:

- `messages/en.json` and `messages/it.json` must not change. If an element is
  removed, its keys stay in place, even unused — this overrides the "delete
  dead copy" rule above for this work.
- No visible text changes in components or pages either.
- Before every push, run `git diff main --stat -- messages/` and confirm it is
  empty; put that output in the report.
- If a change seems to need a copy edit, stop and ask instead.

**Interim light standard (pending the redesign).** Content pages are being
moved off the dark theme onto the light style of `/trust`, `/product` and
`/product/skillvue-assess` (branch `chore/light-theme-interim`). Until the
redesign replaces it, this is the rule for any section you touch:

- A section is `.section-light` (#fff) or `.section-breathe` (#F7F7F7),
  alternating with hard edges. The class is not decoration: the navbar turns
  white only over an element inside one of the two, so a light section drawn
  any other way leaves a black bar over it.
- Text `#121212`, secondary `#4B4B4B`, meta `#707070` (not `#7A7A7A`, which
  fails AA on white and on #F7F7F7); brand `#4B4DF7`
  (hover `#3133E7`) for eyebrows, links and stats; borders and card edges
  `#e5e7eb`. A card takes the other surface: `bg-[#f7f7f7]` on white,
  `bg-white` on grey.
- `Button` and `IconTile` take `mode="light"`. A secondary button on light is
  the `/product` white pill — `variant="secondary" mode="light"
  className={SECONDARY_ON_LIGHT}` from `components/ui/button.tsx` — not the
  bare `#888` variant, which fails contrast.
- **Light pages end on a light final CTA section, then the dark `Footer`.**
  The closing is exactly the Assess closing — white section, gradient panel,
  one heading, one paragraph, one button, nothing else — rendered by
  `components/shared/ClosingPanel.tsx` (Assess uses it too). `ClosingBanner` /
  `SolutionFinalCTA` with `tone="light"` render it; `rule` adds a `#e5e7eb`
  top line after another white section. The default
  `tone="dark"` is the old dark band, kept for pages still dark and `/lp`.
- **Still dark, on purpose:** the `Footer`; heroes with text over a photo; sections over a video with a dark backdrop
  baked in; HubSpot form sections (their light palette ships separately); the
  `/lp` and `/demo` pages; the ROI calculator and the scoring visuals. The
  body stays `#040404`: the sections that are still dark have no background
  of their own and show it through.
- **No gradient accent on a light section** — any of the `.gradient-text`
  family, which starts at `#FFAF64` (about 1.8:1 on white). On a light
  section the accent span keeps its words but has no gradient class and no
  italic, so it reads exactly like the rest of the heading. This holds for
  sections that were light before the switch too. Dark sections keep the
  gradient.

The bullets below predate the switch. Where one describes a dark surface,
it now applies only to the sections that stay dark.

- **H1 hero:** `font-semibold text-[48px] md:text-[58px]`, `lineHeight: 1.1`,
  `letterSpacing: '-0.02em'`. Every h1 on the site is 58px from `md` up, except
  on article pages (below).
  **Exception — Italian /resources/insights:** "Ricerche e approfondimenti di
  settore" has a word ("approfondimenti") wider than a phone's column at 48px,
  so in Italian only the heading scales below `md` —
  `text-[clamp(32px,calc((100vw-64px)/8),48px)]` (32px at 320, 40.75px at 390).
  English stays 48px. No hyphenation. Size any other overflowing Italian
  heading the same way, for that locale only.
- **Hero title and subtitle share one width.** Wrap the h1 and its subtitle in
  `<HeroCopy>` (`components/ui/hero-copy.tsx`) and give the subtitle the
  `hero-subtitle` class, with no `max-w-*` of its own. The subtitle then ends
  on the heading's longest line, whatever the copy or the language.
  Two exceptions, both props of `<HeroCopy>`: a two-column hero that stacks
  on tablet passes `stackOnTablet` (on tablet the copy is full width and the
  subtitle stops at 640px), and a text-only hero (Press, Blog) passes
  `fullWidth` (the same at every width).
- **Tablet** is its own range, `tablet:` in Tailwind (portrait 768–1100px;
  landscape up to 1366px on a touch screen). Gutter 32px, no full-height
  sections, heroes stack, four-up rows go 2×2. DESIGN.md §3.1 has the rules.
- **Titles run continuously.** No `<br>` to force a heading onto a new line
  before the line above is full, and the accent phrase wraps word by word
  (`h1 .gradient-text` is `display: inline`). A deliberate stacked heading
  (book-a-demo, the homepage hero) is the exception, not the pattern.
- **H2 section title:** `font-semibold tracking-[-0.02em]`, max `3rem` (48px)
  reached with a `4vw` slope — `text-[clamp(1.8rem,4vw,3rem)]`. The mobile
  minimum may vary; the max, the slope, the weight and the tracking don't.
- **Section title and subtitle are at most 880px wide** (`max-w-[880px]`, plus
  `mx-auto` when the section is centred), so their lines stay even. No `<br>`
  in a section title, and no orphan words: `h2` is `text-wrap: balance`,
  paragraphs and the other headings `text-wrap: pretty` (`styles/globals.css`).
- **Accent phrase** in a heading: on a dark section, a `t.rich`
  `<span className="gradient-text">`, `font-semibold` like its heading — the
  accent differs by colour, never by weight. On a light section it has no
  gradient (below). **No heading is italic**, accent or not, on any section
  (the `/lp` landing pages are left as they are).
- **Hover belongs to what you can click.** A card or container that is not a
  link or button has no hover state — no shadow, border, background, glow or
  tilt on hover. A card that is a link keeps its hover; a link inside a
  static card animates on its own hover (`group/cta`), not the card's.
  Every link card shows the same effect on keyboard focus: each `hover:`
  has a `focus-visible:` twin and each `group-hover:` a `group-focus-visible:`
  twin, with `group` on the focusable link itself, not a wrapper.
- **Big metric numbers** use the `.stat-value` class. Its font-weight lives
  only in `styles/globals.css` — change it there, never per-file. The largest
  ones (the homepage ROI and problem cards, the customers hero, the solutions
  impact and problem stats) are `text-[32px] md:text-[54px]`.
- **Body and rich text** use the type scale in `styles/globals.css`, one class
  per style, each setting face (Geist), size, line height, weight and tracking:
  `type-body-lg` 18/28 · `type-body` 16/24 · `type-body-bold` 16/24 semibold ·
  `type-body-sm` 14/20 · `type-caption` 12/140% · `type-button` 16/100% medium ·
  `type-link` 16/150% medium · `type-list` 16/160% · `type-blockquote-lg`
  24/140% medium −1% · `type-blockquote` 20/32 −1% · `type-eyebrow` 12/145%
  medium 10% uppercase · `type-code` Geist Mono 13/170%. Text that is not a
  heading takes one of these — no hand-set `text-[Npx]`, `leading-*` or
  `tracking-*` beside it. Headings (h1–h6), big numbers and other display text
  stay Mona Sans; display text that is not an h-tag carries `font-display`.
- **Eyebrows** (`type-eyebrow`) in brand colour are `#6B7DFF` (brand primary
  400) on dark sections and `#4B4DF7` (500) on light ones.
- **Tag pills:** `rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5
  type-caption text-[#4B4B4B]` (Insights cards, Customer testimonials).
- **Button labels** — primary, secondary and tertiary alike — are
  `type-button` (16px medium, 100% line height), sentence case, never
  `uppercase` or tracked. A hand-rolled tertiary CTA (a card's "Read the news",
  "Read interview") is `type-button text-[#4B4DF7]` with a `h-4 w-4` arrow,
  matching the `tertiary` variant in `components/ui/button.tsx`. A pill's
  height comes from its padding (`py-4` for the 48px default). On dark sections
  the `secondary` variant is a solid white outline that fills white with a
  `#121212` label on hover — use `<Button variant="secondary" mode="dark">`,
  never a hand-rolled outline pill.
- **Article pages** — every blog article and every insight opens with
  `components/shared/ArticleHero.tsx`: white, one 780px column (gutters
  included), the listing card's cover under the title at 16:9, never a photo
  behind the text. **Its h1 is the exception to the 58px rule:** 48px, line
  height 1, −0.04em, and below `md`
  `text-[clamp(32px,calc((100vw-64px)/7.3),48px)]` in both languages, because
  the titles hold words like "Representative". The subtitle fills the column,
  so there is no `<HeroCopy>`. A blog article is white (`.section-light`) all
  the way down, its cards `bg-[#f7f7f7]` with a `#e5e7eb` edge and its diagrams
  `#f5f3f1` boxes with a `#d3d3d3` edge (`components/blog/BlockDiagram.tsx`).
  An insight is the same white column all the way down to the closing: its
  stats are 40px Mona Sans medium in `#121212`, its h2s take the hero's 1 /
  −0.04em (48px, "What's Inside" 32px), its chapters are a borderless two-up
  list with a 36px grey icon tile, and only the form sits in a `#f7f7f7` card.
  Newsletters keep their own text-only light hero on a grey body.
- **Resources page heroes:** Insights is a `lg:grid-cols-12` grid, copy on the
  left, a `<HeroVideo>` on the right (webm + mp4 + poster in `public/videos/`).
  Press and Blog are text only (their animated visuals were removed):
  `<HeroCopy fullWidth>`, sized to their content with the Insights hero's
  padding.
- **Navbar** is flat `#ffffff` on light sections and `#000000` on dark ones —
  no translucent tints. The **mobile menu**, its focus rings and its CTA
  follow the same rule: white with `#121212` text and a `#4B4DF7` ring over a
  light section, black over a dark one. Its **dropdown panels** are `#ffffff` on light sections
  too, but `#1e1e1e` on dark — a dark-mode dropdown flush against the navbar's
  own `#000000` reads as invisible but for its border. The Platform panel is two
  titled columns (`groups` in `Navbar.tsx`); its item descriptions are `#A3A3A3`,
  a design decision that is below AA on white and stays in that panel. The customer stories
  filter dropdowns sit on page content, not the navbar; on the (now light)
  Explore section they are white with a `#e5e7eb` edge, like the partners filter.
- **Closing banners** have equal space above and below. On a light page
  (interim standard) the closing is `<ClosingPanel>`, the Assess closing
  exactly, with Assess's spacing (`py-16 md:py-[88px] lg:py-[112px]`). On a
  dark page (the `/lp` pages) it is `ClosingBanner`'s default dark band
  (`py-20 lg:py-24`, `rounded-3xl border border-white/[0.06] bg-white/[0.02]
  backdrop-blur-sm`, logo row).
- **Dark text on light sections** is `#121212` and its opacity variants. Light
  section background is `.section-breathe` (`#F7F7F7`).
- **Colours:** every hex drawn in `app/`, `components/`, `i18n/` and
  `globals.css` must be in the palette in `scripts/check-colors.mjs`. A new
  colour is added there in the same change that draws it — and never to silence
  a false positive. A component that redraws the product UI in HTML in place of
  a screenshot (`components/product/`: `map-screens.tsx`, `map-skills-demo.tsx`,
  `map-page-screens.tsx`, `assess-screens.tsx`, `decide-demo.tsx`) draws the
  product's own colours; those go in `PRODUCT_UI` in the same script, allowed
  in that file only.
- When a redesign changes one of these on one page, it is either a new
  standard — apply it to its sibling pages and update this section — or it is
  drift.

## Navigation

`router.push` comes from `@/i18n/navigation`, **not** `next/navigation`. It
applies `localizePath`, which is what turns `/book-meeting` into
`/it/prenota-incontro` for an Italian visitor. `check:navigation` guards it.

For a raw `<a href>`, use `href(id, locale)` from `@/i18n/routes`.

## Conventions

- **Fonts:** Geist (body, one variable woff2) and Mona Sans (headings and
  display), both self-hosted via `@font-face` in `styles/globals.css`; Geist
  Mono for `type-code`. `tailwind.config.ts` still says `Inter` for `sans` — it
  is stale and overridden by the `body` rule; don't "fix" it by adding Inter.
  Mona Sans draws the double-storey "a" (stylistic set `ss05`), switched on in
  `styles/globals.css` wherever Mona Sans is set — never on the root, because
  Geist has an `ss05` of its own. A new rule that sets Mona Sans needs it too.
- **`./app/**` is in the Tailwind content globs and must stay.** Without it a
  page compiles and silently loses every utility it uses.
- **Scroll animations are `<Reveal>`, not framer-motion.** The site has one
  animation — fade in, rise, once, on scroll into view — and
  `components/ui/reveal.tsx` is it: an IntersectionObserver and a CSS
  transition. framer-motion costs ~38 KB gz on a page that loads it, so reach
  for it only when the thing is genuinely state-driven (an exit animation, a
  carousel, an animated value). A handful of files still do, correctly.
- **Don't wrap a masked, animated element (the logo marquee) in `<Reveal>`.**
  Mobile Safari stops repainting it when an ancestor's transform toggles.
- **Images:** AVIF for photos, `loading="lazy" decoding="async"` below the fold,
  `fetchPriority="high"` on the LCP image (`check:images`). Kebab-case
  filenames, no spaces.
- **Logic a gate can test lives in a `.ts` module** the gate imports
  (`components/customers/talent-pioneers-carousel.ts` and
  `check:talent-pioneers-carousel`), not buried in a component.
- **CSS delivery** is decided and measured: one external sheet, no `inlineCss`.
  See `harness/docs/conventions.md`.
- **`assets/` is build input, not `public/`.** The two Mona Sans ttf weights
  live there because satori cannot read the woff2 the site serves. Conversely
  `public/robots.txt` and `public/site.webmanifest` are requested by name and
  referenced by no source file — `check:assets` asserts them explicitly, and
  also fails on an asset a page asks for that is not in `public/`.
- HubSpot forms are embedded by portal ID + form GUID: `book-meeting`,
  `app/[locale]/lp/*`, the insight pages (GUIDs in `data/whitepapers.ts`) and
  `components/customers/TalentPioneersContactForm.tsx`. GTM is in
  `app/[locale]/layout.tsx`; demo pages push a `demo_view` event
  (`check:demo-event`).
- Every page renders `Navbar` + `Footer` itself; the layout is the shell only.
- A component nothing imports, or imports but never renders, fails
  `check:dead`. Delete it or wire it up.

## Agent harness

Structured multi-agent work runs through `harness/`. Start at
`harness/AGENTS.md` (the map), gate with `./harness/init.sh`, and grade against
`harness/CHECKPOINTS.md`. Backlog is GitHub Issues, label `harness`. The three
subagents are `.claude/agents/site-{leader,implementer,reviewer}.md`.

Not every change needs it — a copy fix or a single-page redesign doesn't. Reach
for it when work spans several pages, several agents, or touches routing, i18n
or the gates.

The App Router migration is finished: there is no `app-router` branch and no
`pages/` directory. The base for every branch is `main`.

## Git

One branch per change, PR into `main` (Vercel auto-deploys; CI runs the gates
and the build). Commit and push only when asked.

Open normal PRs, not drafts. Reviews happen before merging.

**No AI attribution, anywhere.** No `Co-Authored-By: Claude`, no session URL, no
"Generated with Claude Code" — not in a commit message, not in a PR body, not in
a code comment. A commit ends with its last real paragraph. It was missed for
43 commits on one branch, and again in #194; `harness/CHECKPOINTS.md` C6 says it
too.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
