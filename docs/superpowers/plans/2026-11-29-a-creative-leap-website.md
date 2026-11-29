# A Creative Leap Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the seven-page A Creative Leap marketing site (static Astro, one Vercel contact function), with Jessica's copy, assets and the paint-on motion system, ready for deploy to Vercel Hobby.

**Architecture:** An Astro static site. One `Base` layout holds the nav and footer. All copy and lists live in typed data modules under `src/data/`. Empty data means a section is omitted in production and shows a labeled placeholder in dev. Motion is CSS/SVG plus two small vanilla scripts (scroll reveal and cursor trail). Contact posts to `api/contact.ts`, a Vercel function that sends mail through Resend.

**Tech Stack:** Astro (current stable via `npm create astro@latest`, Node 22+) · TypeScript · `astro:assets` for images · `@astrojs/sitemap` · `resend` · Vitest (unit) · Playwright + `@axe-core/playwright` (e2e). No UI framework.

**Spec:** `docs/superpowers/specs/2026-11-29-a-creative-leap-website-design.md`. It is the design authority. Copy and assets come from `docs/source/` (newest wins: `content-from-jessica-2026-11-29.md` → `website-outline-and-copy.md` → `brand-guide.md`). Visual reference: `docs/superpowers/specs/experience-and-design-language.html`.

## Global Constraints

- Host: Vercel **Hobby (free)**. Nothing may require a paid plan. Resend free tier.
- Contact form fields: **name, email, message** only. Mail goes to `jessica@acreativeleap.com` with `reply_to` set to the visitor.
- No booking link, newsletter, email list, checkout, CMS, blog or analytics.
- Colors: plum `#821b60`, soft purple `#674572`, green `#6cb83a`, light green `#9bd46e`, steel blue `#3c557c`, charcoal `#2e2e2e`, warm gray `#f5f4f0`, plum tint `#f3e6ef`, white `#ffffff`.
- Text on green is charcoal `#2e2e2e`, **never white**. WCAG AA everywhere (body text 4.5:1).
- Fonts: Caveat Brush (titles, mixed case), Oswald (small all-caps eyebrows, steel blue), Nunito Sans (everything else). Self-hosted.
- Jessica's copy is verbatim. Trimming for layout is allowed; changing meaning is not. "We" sitewide; "I" only on Meet Jessica.
- "Rooted & Reaching" appears only as a training name. No theme is built on it.
- Logo artwork is never recolored, except the two white-wordmark/all-white files already made.
- Motion: at most one animation in view at a time. Calm easing. No flashing, no endless loops, no auto-rotating carousels. `prefers-reduced-motion: reduce` shows final states instantly and disables the cursor trail. Text never animates in.
- Every page works at 360px wide with no horizontal scroll, works with JS off (except the inline form submit, which falls back to a normal POST), and is keyboard navigable.
- Quality bar: Lighthouse mobile performance ≥ 90, accessibility ≥ 95.
- Only use Impeccable on the built site, never on `docs/` (that folder is ignored in `.impeccable/config.json`).

## Review Focus

1. **The contact send fails** (network error or a 500 from the function). The visitor's typed text stays in the form and a message shows `jessica@acreativeleap.com` so they can email instead. Pinned in Task 8 (`keeps text and shows email on failure`).
2. **Reduce motion is on.** Every image, logo, ring and drawing is fully visible on first paint, and no cursor trail element exists. Pinned in Task 4 (`reduced motion shows final state`).
3. **A section's data is empty in production.** The section is absent from `dist/`, and the word "Placeholder" appears nowhere in built HTML. Pinned in Task 2 (`placeholders never ship`).
4. **A phone at 360px.** No horizontal scroll on any page; the Let's Talk button stays visible beside the menu toggle. Pinned in Task 1 (`360px no overflow, Let's Talk visible`) and re-run for all routes in Task 10.
5. **A bot fills the honeypot, or the message is huge.** The honeypot gets a 200 response and nothing is sent. A message over 5,000 characters gets a 400 response with a field error. Pinned in Task 8 (`honeypot drops silently`, `rejects oversize message`).

---

## File Structure

```
astro.config.mjs            site URL, sitemap, image config
vercel.json                 redirects (filled at cutover), clean URLs
api/contact.ts              Vercel function: POST → validate → Resend
src/lib/contact.ts          validateContact(), buildEmail(): pure, unit-tested
src/lib/content.ts          isPresent(), missingSections(): placeholder logic
src/integrations/missing-content.ts   build hook that prints omitted sections
src/data/site.ts            contact email, links, nav, footer tagline, credentials line
src/data/home.ts            hero, beliefs, three ways, creative invitation, closing CTA
src/data/consulting.ts      intro, services, trainings, formats, projects
src/data/shop.ts            tees + downloads intro copy, products[], license line
src/data/people.ts          meet-jessica bio + highlights, choreography bio, reel, gallery
src/data/proof.ts           collaborators[], testimonials[], podcasts[]
src/styles/tokens.css       color/type/space tokens, @font-face
src/styles/global.css       base element styles, buttons, cards, bands
src/layouts/Base.astro      <head>, Nav, Footer, motion + cursor scripts
src/components/
  Nav.astro  Footer.astro  Button.astro  Eyebrow.astro
  Section.astro             band wrapper (white | tint | plum | purple), torn-edge option
  Placeholder.astro         dev-only dashed box; renders nothing in prod
  PaintReveal.astro         image + SVG brush-stroke mask
  Rings.astro  Swash.astro  LineArt.astro   SVG motifs
  TapedPhoto.astro          washi-taped, tilted photo
  BeliefCard.astro  OfferCard.astro  ProjectCard.astro  ProductCard.astro
  LogoStrip.astro  PodcastCards.astro  Testimonials.astro  ContactForm.astro
src/scripts/reveal.ts       IntersectionObserver play-once + session first-load flag
src/scripts/cursor.ts       brush trail (fine pointer + motion allowed only)
src/scripts/contact-form.ts fetch submit, prefill from ?topic=license, failure fallback
src/assets/                 optimized copies of docs/source assets used by the site
src/pages/ index  work-with-us  shop  lets-talk  meet-jessica  choreography  404 (.astro)
public/ favicon.svg  og.jpg  resume/jessica-flowers-resume.pdf  robots.txt
tests/unit/*.test.ts        Vitest
tests/e2e/*.spec.ts         Playwright (runs against `astro preview`)
```

---

### Task 1: Scaffold, tokens, layout and routes

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `vercel.json`, `playwright.config.ts`, `vitest.config.ts`, `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/{Nav,Footer,Button,Eyebrow,Section}.astro`, `src/data/site.ts`, the seven `src/pages/*.astro` stubs plus `404.astro`, `public/favicon.svg`
- Modify: `assets/icon.svg` (replace the rose-red placeholder with a plum mark), `.gitignore` (add `node_modules/`, `dist/`, `.vercel/`, `test-results/`)
- Test: `tests/e2e/layout.spec.ts`

**Interfaces:**
- Produces:
  - `Base.astro` props `{ title: string; description: string; ogImage?: string }`
  - `Section.astro` props `{ id?: string; tone?: 'white'|'tint'|'warm'|'plum'|'purple'; torn?: 'top'|'bottom'|'both' }`
  - `Button.astro` props `{ href: string; variant: 'primary'|'secondary'; newTab?: boolean }`
  - `Eyebrow.astro` with a default slot
  - `site.ts` exports `site` with `email: 'jessica@acreativeleap.com'`, `linkedin: 'https://www.linkedin.com/company/81932370/'`, `instagram: ''`, `printify: 'https://a-creative-leap.printify.me/'`, `etsy: 'https://acreativeleap.etsy.com'`, `location: 'Phoenix, Arizona'`, `tagline`, `credentials: string[]`, `nav: {label, href}[]`.

- [ ] **Step 1:** Scaffold with `npm create astro@latest . -- --template minimal --typescript strict --no-git --install`. Add `@astrojs/sitemap`, `resend`, and dev deps `vitest`, `@playwright/test`, `@axe-core/playwright`. Scripts: `dev`, `build`, `preview`, `test` (`vitest run`), `e2e` (`playwright test`). Playwright `webServer` runs `npm run build && npm run preview` on port 4321. Projects: `desktop` (1280×800) and `phone` (360×740, `hasTouch: true`).
- [ ] **Step 2:** Write `tests/e2e/layout.spec.ts`:
  - `every route returns 200 and has one h1`: for `/`, `/work-with-us`, `/shop`, `/lets-talk`, `/meet-jessica`, `/choreography`, each response is 200 and `h1` has count 1.
  - `nav links`: the nav shows "We Believe" → `/#we-believe`, "Work With Us", "Shop", and a "Let's Talk" link with href `/lets-talk`.
  - `360px no overflow, Let's Talk visible` (phone project): `document.documentElement.scrollWidth <= 360` and the "Let's Talk" nav link is visible on every route.
  - `footer`: contains `© 2026 A Creative Leap · Phoenix, Arizona`, plus links to `/meet-jessica` and `/choreography`.
- [ ] **Step 3:** Run `npm run e2e -- layout`. Expected: FAIL (the routes are missing).
- [ ] **Step 4:** Implement the tokens (Global Constraints values as CSS custom properties). Self-host the three fonts with `font-display: swap`. Add global styles: rounded buttons, where primary is green with charcoal text and secondary is a steel-blue outline. Nav: sticky, logo left; on phones the links collapse into a `<details>`-based menu so it works without JS, and Let's Talk stays outside the menu. Footer: three columns per the spec, the bottom line, and the two-tone stripe (soft purple then green). Footer tagline: "Creative, responsive approaches to support individuals and organizations." Page stubs each have a real `<h1>` and title.
- [ ] **Step 5:** Run `npm run e2e -- layout`. Expected: PASS on both projects.
- [ ] **Step 6:** Commit: `feat: scaffold Astro site with brand tokens, layout and routes`.

### Task 2: Content data and placeholder system

**Files:**
- Create: `src/lib/content.ts`, `src/components/Placeholder.astro`, `src/integrations/missing-content.ts`, `src/data/{home,consulting,shop,people,proof}.ts`
- Modify: `astro.config.mjs` (register the integration)
- Test: `tests/unit/content.test.ts`, `tests/e2e/placeholders.spec.ts`

**Interfaces:**
- Produces:
  - `isPresent(v: unknown): boolean`. False for `''`, `null`, `undefined`, an empty array, or an object whose every value is not present.
  - `missingSections(): string[]`. Labels of empty optional sections: "Testimonials", "Choreography reel", "Choreography photos", "Instagram".
  - `Placeholder.astro` props `{ label: string; note?: string }`. In dev it renders a dashed box reading `Placeholder: {label}`; in prod (`import.meta.env.PROD`) it renders nothing.
  - Data exports (all typed):
    - `home.{hero, believeIntro, beliefsLeadIn, beliefs[{name, definition, icon}], threeWays[{title, copy, cta, href, tone}], invitation{heading, prompts, share}, closing}`
    - `consulting.{intro, services[{name, description}], trainingsIntro, trainings[{name, who, leaveWith}], formats, customLine, projects[{org, summary, story, photo?}]}`
    - `shop.{tees{headline, copy}, downloads{headline, copy}, products[{line:'tees'|'downloads', title, line1, image, url}], licenseLine}`
    - `people.{bio, highlights[], choreoBio, reelUrl:'', gallery:[]}`
    - `proof.{collaborators[{name, logo?}], testimonials:[], podcasts[{show, episode, summary, url, cover}]}`
- All copy is pasted verbatim from `docs/source/content-from-jessica-2026-11-29.md` (hero, beliefs, consulting intro, projects, Trauma-Informed Basics, choreography bio, podcast) and `website-outline-and-copy.md` (We Believe intro, three-ways copy, services, trainings intro and the two outline trainings, formats closing line, shop copy, Let's Talk copy, creative invitation, closing call to action). `licenseLine` = "Using this with a whole team or organization? Contact Jessica about an organization license." `projects[].summary` is a one-line trim of each story.

- [ ] **Step 1:** Write `tests/unit/content.test.ts`:
  - `isPresent` returns false for `''`, `[]`, `{a:''}` and `{a:[]}`, and true for `'x'`, `[1]`, `{a:'x'}`.
  - `missingSections()` equals `['Testimonials','Choreography reel','Choreography photos','Instagram']` with the shipped data.
  - `home.beliefs.map(b=>b.name)` equals `['Trauma Informed','Collaborative','Inclusive','Strengths Based','Fun']`.
  - `home.hero.headline` equals `'What if we embraced our creativity?'` and `home.hero.headlineAccent` equals `'to create healthier, happier people and places!'`.
  - `consulting.trainings.map(t=>t.name)` equals `['Rooted & Reaching','Beyond the Behavior','Trauma-Informed Basics']`.
  - `consulting.projects.map(p=>p.org)` has length 4.
- [ ] **Step 2:** Write `tests/e2e/placeholders.spec.ts`, test `placeholders never ship`: read every `.html` file under `dist/` and assert none contains `Placeholder:`.
- [ ] **Step 3:** Run `npm test` and `npm run e2e -- placeholders`. Expected: FAIL.
- [ ] **Step 4:** Implement `content.ts`, the data files, `Placeholder.astro`, and the integration. The integration's `astro:build:done` hook prints `Omitted (content missing): <labels>` using `missingSections()`.
- [ ] **Step 5:** Run both again. Expected: PASS. `npm run build` prints the four omitted labels.
- [ ] **Step 6:** Commit: `feat: typed content data with placeholder omission`.

### Task 3: Brand assets and SVG motifs

**Files:**
- Create: `src/assets/logo/{logo-color,logo-white-wordmark,logo-white}.png`, `src/assets/photos/*` (only the photos used; see the spec §9), `src/assets/podcast/unvarnished-edit.jpg`, `public/resume/jessica-flowers-resume.pdf`, `src/components/{Rings,Swash,LineArt,TapedPhoto,LogoStrip}.astro`, `src/assets/collaborators/*` (svg/png)
- Test: `tests/e2e/assets.spec.ts`

**Interfaces:**
- Produces:
  - `Rings.astro` props `{ corner: 'tl'|'tr'|'bl'|'br'; size?: string; tint?: boolean }`. Draws three stroked quarter-circles: plum, green `#6cb83a` and light green `#9bd46e`. With `tint`, it uses lighter versions for plum bands.
  - `Swash.astro` props `{ color: 'plum'|'blue'|'green'; side: 'left'|'right' }`. A dry-brush stroke SVG path.
  - `LineArt.astro` props `{ name: 'brain'|'leap'|'arrow'|'heart'|'hands'|'people'|'smile'|'spark'; onGreen?: boolean }`. Single-line SVG paths marked `data-draw` for Task 4. `onGreen` puts the drawing in white on a painted green circle.
  - `TapedPhoto.astro` props `{ src: ImageMetadata; alt: string; tilt?: number; tape?: 'plum'|'green'|'blue'|'purple' }`
  - `LogoStrip.astro`: no props; reads `proof.collaborators`.
- [ ] **Step 1:** Write `tests/e2e/assets.spec.ts`:
  - `every img has non-empty alt` on all routes (decorative SVGs use `aria-hidden="true"`).
  - `resume link`: `/meet-jessica` has a link to `/resume/jessica-flowers-resume.pdf` and that URL returns 200 with `application/pdf`.
  - `logo strip`: `/` shows six collaborator items, each an `img` with alt equal to the org name or a text label.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Copy assets from `docs/source/assets/` into `src/assets/` (originals untouched). Clean the stray white pixels near the dancer's hand in the white-wordmark logo: only recolor purple-range pixels with x ≥ 212 *and* outside the hand's bounding box. Collect the six collaborator logos from each organization's site, preferring SVG; anything not found is a text label in Oswald. Show logos in one tone via CSS `filter`, or a single-color SVG fill. Build the SVG motifs by hand from the reference images in `docs/source/design-samples/Brand Elements/extracted-images/` and the Facilitator Kit.
- [ ] **Step 4:** Run it. Expected: PASS (the strip test passes once Task 5 places the strip; until then mark it `test.fixme` and unfix it in Task 5).
- [ ] **Step 5:** Commit: `feat: brand assets, collaborator logos and SVG motifs`.

### Task 4: Motion system (paint reveal, scroll reveal, cursor)

**Files:**
- Create: `src/components/PaintReveal.astro`, `src/scripts/reveal.ts`, `src/scripts/cursor.ts`
- Modify: `src/layouts/Base.astro` (load both scripts), `src/styles/global.css` (reveal states)
- Test: `tests/e2e/motion.spec.ts`, `tests/unit/reveal.test.ts`

**Interfaces:**
- Consumes: elements marked `data-draw` (LineArt, Rings) from Task 3.
- Produces:
  - `PaintReveal.astro` props `{ src: ImageMetadata; alt: string; priority?: boolean; strokes?: number }`. The image sits under an SVG `<mask>` of `strokes` thick brush paths (default 5).
  - The class `.reveal` plus `data-reveal` on any element. `reveal.ts` adds `.is-revealed` once, when the element is 25% visible.
  - `shouldAnimate(opts: { reducedMotion: boolean; firstLoadDone: boolean; isHero: boolean }): boolean` in `reveal.ts` (pure).
- Rules:
  - Hero/logo paint runs 1.2–1.8s, only on the first page view of the session (`sessionStorage['acl-painted']`, in try/catch).
  - With no JS, reduced motion, or after the first load, the final state is shown immediately. CSS defaults to the revealed state; the script adds `.motion-ok` on `<html>` before first paint to enable the hidden-then-reveal states.
  - The cursor trail exists only when `(pointer: fine)` matches and motion is allowed. It is `pointer-events: none` and `aria-hidden`, drawn on a fixed canvas, about 12 short-lived brand-color dabs.
- [ ] **Step 1:** Write `tests/unit/reveal.test.ts`. `shouldAnimate` returns false when `reducedMotion`; false for `isHero && firstLoadDone`; true for `isHero && !firstLoadDone && !reducedMotion`; true for non-hero when motion is allowed.
- [ ] **Step 2:** Write `tests/e2e/motion.spec.ts`:
  - `reduced motion shows final state`: with `reducedMotion: 'reduce'`, every `[data-reveal]` and PaintReveal mask on `/` has computed opacity 1 and no running animations (`document.getAnimations().length === 0` after load), and `#cursor-trail` count is 0.
  - `no-JS shows everything`: `javaScriptEnabled: false`, and `/` has the same visibility assertions.
  - `hero paints once per session`: in the first visit `html` has `.motion-ok` and the hero mask animates; after navigating to `/work-with-us` and back, `getAnimations()` on the hero mask is empty.
  - `no cursor trail on touch` (phone project): `#cursor-trail` count is 0.
- [ ] **Step 3:** Run them. Expected: FAIL.
- [ ] **Step 4:** Implement. Use the `stroke-dashoffset` animation on the mask paths. Only one effect plays at a time: when the observer reveals several elements together, stagger them by 150ms so they play in sequence rather than at once. Hover: links and buttons get a painted-underline swash (CSS `background-size` transition).
- [ ] **Step 5:** Run them. Expected: PASS.
- [ ] **Step 6:** Commit: `feat: paint-on reveal, scroll reveal and cursor trail`.

### Task 5: Home page

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/components/{BeliefCard,OfferCard,PodcastCards,Testimonials}.astro`
- Test: `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `home`, `proof`, `site`. Components from Tasks 1–4.
- Produces:
  - `PodcastCards.astro`: no props. One card renders as a single featured card; two or more render as a scroll-snap row with prev/next buttons (`aria-label`s "Previous episode" and "Next episode"). No auto-rotate.
  - `Testimonials.astro` props `{ limit?: number }`. Renders `Placeholder` when empty.
- [ ] **Step 1:** Write `tests/e2e/home.spec.ts`:
  - `hero copy`: `h1` contains `What if we embraced our creativity?` and the accent line, and the subhead text is exact. The "Work With Us" button goes to `/work-with-us` and "Visit the Shop" to `/shop`.
  - `credentials line` contains `Certified ACEs Trainer` and `Certified Healing Centered Engagement Practitioner`.
  - `#we-believe` has five belief cards in order, and the lead-in text is exact.
  - `three ways` links: `/work-with-us`, `/shop#tees`, `/shop#downloads`.
  - `podcast`: one card shows "The Unvarnished Edit", with a Listen link to `https://youtu.be/J_JOy3sgH08` (query allowed), `target="_blank"` and `rel` containing `noopener`; there are no prev/next buttons.
  - `invitation`: the four prompts are visible. The share paragraph (`#WhatWillYouCreate`) is **absent** while `site.instagram` is empty.
  - `closing CTA`: "Ready to leap?" with a Let's Talk link.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Build the sections in spec §9 order with `Section` tones:
  - hero: white, with a PaintReveal hero photo (`Sticky Notes Jessica.jpg` or a workshop shot), Rings top-right, and a swash behind the headline
  - credentials line
  - We Believe: tint, with LineArt icons per belief
  - three ways: white, with three OfferCards colored plum, green and blue
  - Trusted by: warm gray, with LogoStrip and Testimonials limit 1
  - As Heard On
  - Creative invitation: plum band, torn edges, TapedPhoto of workshop art
  - closing: purple band, white text, a green button

  Sprinkle 2–3 TapedPhotos through the page. Unfix the Task 3 strip test.
- [ ] **Step 4:** Run `npm run e2e -- home assets`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: home page`.

### Task 6: Work With Us page

**Files:**
- Modify: `src/pages/work-with-us.astro`
- Create: `src/components/ProjectCard.astro`
- Test: `tests/e2e/work.spec.ts`

**Interfaces:**
- Consumes: `consulting`, `proof`, `LogoStrip`, `Testimonials`.
- Produces: `ProjectCard.astro` props `{ org: string; summary: string; story: string; photo?: ImageMetadata }`. It uses native `<details>`/`<summary>`, so the expand works without JS and is keyboard accessible.
- [ ] **Step 1:** Write `tests/e2e/work.spec.ts`:
  - `h1` is "Collaborative Consulting", and the intro starts "Every project starts with listening."
  - Five services and three trainings by name. The formats text contains "in person or live virtual". The custom-training line is exact.
  - `projects expand`: four `details` elements, all closed at load. Clicking the Paws for Youth summary reveals "theory of change", and keyboard Enter on a summary toggles it.
  - The page has no "Rooted" heading beyond the training-name cell (`getByRole('heading', { name: /Rooted/ })` count 0).
  - There's a Let's Talk call to action at the end.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement. Services go in numbered cards (a plum circle with a white number). Trainings go in an outlined 2×2/3-up grid with big plum numerals. Use a "Try asking"-style callout for the formats. Desert Foothills Library has no photo, so use a LineArt drawing.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Work With Us page`.

### Task 7: Shop page

**Files:**
- Modify: `src/pages/shop.astro`, `src/data/shop.ts` (products)
- Create: `src/components/ProductCard.astro`, `src/assets/products/*`
- Test: `tests/e2e/shop.spec.ts`

**Interfaces:**
- Consumes: `shop`, `site`.
- Produces: `ProductCard.astro` props `{ title: string; line1: string; image: ImageMetadata; url: string }`. The whole card is one link, opening in a new tab.
- [ ] **Step 1:** Write `tests/e2e/shop.spec.ts`:
  - `#tees` with h2 "Wear the Message" and 3–4 product cards. "Shop all tees" goes to `https://a-creative-leap.printify.me/` with `target=_blank`.
  - `#downloads` with h2 "Take-Home Tools" and 3–4 cards, including one whose title contains "Facilitator Kit". "Browse downloads on Etsy" goes to `https://acreativeleap.etsy.com`.
  - `license line`: the exact `licenseLine` text, linking to `/lets-talk?topic=license`.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Pick 3–4 current listings per store. Download each listing's main image once into `src/assets/products/`. Fill `shop.products` with the title, a one-line description from the listing, and the listing URL.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Shop page with curated products and license link`.

### Task 8: Contact form and function

**Files:**
- Create: `src/lib/contact.ts`, `api/contact.ts`, `src/components/ContactForm.astro`, `src/scripts/contact-form.ts`
- Modify: `src/pages/lets-talk.astro`
- Test: `tests/unit/contact.test.ts`, `tests/unit/api-contact.test.ts`, `tests/e2e/contact.spec.ts`

**Interfaces:**
- Produces:
  - `validateContact(input: Record<string, unknown>): { ok: true; data: { name: string; email: string; message: string } } | { ok: false; errors: Partial<Record<'name'|'email'|'message', string>> } | { ok: 'spam' }`
    - Trims all fields.
    - `name`: 1–100 characters.
    - `email`: must match `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, max 254.
    - `message`: 1–5000 characters.
    - A non-empty `website` field (the honeypot) returns `{ ok: 'spam' }`.
  - `buildEmail(d): { from: string; to: string; replyTo: string; subject: string; text: string }`
    - `from` is `'A Creative Leap website <website@acreativeleap.com>'`
    - `to` is `'jessica@acreativeleap.com'`
    - `subject` is `` `New message from the website: ${d.name}` ``
  - `api/contact.ts` exports `POST(request: Request): Promise<Response>`. It accepts JSON or form-encoded bodies.
    - **JSON:** `200 {ok:true}`, `400 {ok:false, errors}`, `500 {ok:false}`.
    - **Form POST (no JS):** `303` to `/lets-talk?sent=1` or `/lets-talk?error=1`.
    - **Spam:** behaves as success and sends nothing.
    - Reads `process.env.RESEND_API_KEY`. The Resend client is injected via `createHandler(send)` so tests can mock it; `POST = createHandler(resendSend)`.
  - `contact-form.ts`:
    - With `?topic=license`, it pre-fills the message with "I'm interested in an organization license for…".
    - Submit uses fetch JSON and shows inline errors.
    - On failure, it keeps the field values and shows "Something went wrong sending your message. You can email Jessica directly at jessica@acreativeleap.com." with a mailto link.
    - On success, it replaces the form with a thank-you message that repeats the two-business-day promise.
- [ ] **Step 1:** Write `tests/unit/contact.test.ts`:
  - Valid input → `ok:true` with trimmed values.
  - Empty name → `errors.name`. `'bad@'` → `errors.email`.
  - `rejects oversize message`: 5,001 characters → `errors.message`.
  - `honeypot drops silently`: `website:'x'` → `{ok:'spam'}`.
  - `buildEmail` uses the exact from, to and subject, and `replyTo` equals the visitor's email.
- [ ] **Step 2:** Write `tests/unit/api-contact.test.ts` using a mock `send`:
  - JSON valid → 200 and `send` called once with `buildEmail` output.
  - JSON invalid → 400 and `send` not called.
  - Honeypot → 200 and `send` not called.
  - `send` throws → 500.
  - A form-encoded valid body → 303 with `Location` `/lets-talk?sent=1`.
- [ ] **Step 3:** Write `tests/e2e/contact.spec.ts`. Route `/api/contact` with `page.route`.
  - `prefill`: `/lets-talk?topic=license` has the message textarea starting "I'm interested in an organization license for".
  - `success`: fulfill 200 and the thank-you text is visible.
  - `keeps text and shows email on failure`: fulfill 500. The name, email and message keep their typed values, and the error is visible with a `mailto:jessica@acreativeleap.com` link.
  - Only three visible inputs: name, email, message. The honeypot is visually hidden, `tabindex=-1` and `aria-hidden`.
  - The page shows jessica@acreativeleap.com as a mailto link, and there's no booking link.
- [ ] **Step 4:** Run `npm test` and `npm run e2e -- contact`. Expected: FAIL.
- [ ] **Step 5:** Implement. The page copy is verbatim from the outline's Let's Talk section, including the two-business-day promise. Show the `?sent=1` and `?error=1` states for the no-JS path.
- [ ] **Step 6:** Run them. Expected: PASS.
- [ ] **Step 7:** Commit: `feat: contact form with Resend function`.

### Task 9: Meet Jessica and Choreography

**Files:**
- Modify: `src/pages/meet-jessica.astro`, `src/pages/choreography.astro`
- Test: `tests/e2e/people.spec.ts`

**Interfaces:**
- Consumes: `people`, `proof.podcasts`, `site`, `Placeholder`, `PaintReveal`.
- [ ] **Step 1:** Write `tests/e2e/people.spec.ts`:
  - `/meet-jessica`:
    - `h1` "Meet Jessica"
    - the headshot img alt contains "Jessica Flowers"
    - the bio is written in first person (contains "I'm Jessica Flowers")
    - the highlights include "BA in Theatre"/"Arizona State University"
    - a "Download my resume" link to the PDF
    - an "I also dance" link to `/choreography`
    - a Podcasts & Press list with 1 item
  - `/choreography`:
    - `h1` "Choreography"
    - the bio contains "150 musical productions"
    - no `iframe` (the reel is empty)
    - the painting image `color of dance` is shown
    - a booking line linking to `/lets-talk`
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement. The reel renders as a `youtube-nocookie`/Vimeo iframe with a `title` only when `people.reelUrl` is set; otherwise it's a Placeholder. The gallery falls back to the painting when it's empty. Put the keynote photo on Meet Jessica.
- [ ] **Step 4:** Run it. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: Meet Jessica and Choreography pages`.

### Task 10: SEO, accessibility and performance gates, and deploy notes

**Files:**
- Create: `public/robots.txt`, `public/og.jpg`, `tests/e2e/a11y.spec.ts`, `DEPLOY.md`
- Modify: `astro.config.mjs` (`site: 'https://www.acreativeleap.com'`, sitemap), `src/layouts/Base.astro` (meta and OG tags), `README.md`
- Test: `tests/e2e/a11y.spec.ts`

- [ ] **Step 1:** Write `tests/e2e/a11y.spec.ts`. For every route:
  - axe (`@axe-core/playwright`, tags `wcag2a`, `wcag2aa`) has zero violations
  - `<title>` and `meta[name=description]` are non-empty, and `og:image` is present
  - at 360px there's no horizontal overflow
  - Tab reaches the Let's Talk link within the first five stops
- [ ] **Step 2:** Run it. Expected: FAIL until the meta tags exist. Fix any axe violations found, especially contrast on purple and green.
- [ ] **Step 3:** Add the meta, OG image (logo on warm gray, 1200×630), sitemap and robots.
- [ ] **Step 4:** Run the whole suite: `npm test && npm run e2e`. Expected: all PASS. Run Lighthouse on `npm run preview` for `/` and `/work-with-us` in mobile mode. Record the scores in the commit message: performance ≥ 90, accessibility ≥ 95. If performance falls short, fix the image sizes or effect cost first.
- [ ] **Step 5:** Write `DEPLOY.md` with the spec §15 steps:
  - the Vercel Hobby project on Jessica's account
  - the `RESEND_API_KEY` env var
  - verifying the domain in Resend
  - **adding** the Vercel and Resend DNS records beside the existing MX records, never replacing them
  - listing the old site's URLs and adding `vercel.json` redirects
  - sending a live test message
  - running Impeccable on the deployed site
- [ ] **Step 6:** Commit: `chore: SEO, a11y gates and deploy notes`.

---

## Self-review notes

- **Spec coverage:**
  - §5 decisions → Global Constraints and Tasks 5–8
  - §6 routes → Task 1
  - §7 visual system → Tasks 1, 3, 5–7
  - §8 motion → Task 4
  - §9 pages → Tasks 5–9
  - §10 function → Task 8
  - §11 placeholders → Task 2
  - §12 assets → Task 3
  - §13 quality bar → Task 10
  - §15 deploy → `DEPLOY.md` (deployment itself waits for Lucas)
- **Open item carried from the spec:** whether the resume PDF (with her personal email and phone) is published as-is. Task 3 ships it as-is. If Jessica says no, swap the file or remove the link and the `resume link` assertion.
