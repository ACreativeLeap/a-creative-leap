# A Creative Leap Website: Design

**Date:** 2026-11-29 · **Status:** draft, awaiting Lucas's approval
**Companion:** `experience-and-design-language.html` (the visual version of this doc, with swatches, the type specimen, sample galleries and reference notes)
**Sources of truth:** `docs/source/`. Where these disagree, the newer one wins:
1. `content-from-jessica-2026-11-29.md` (newest: Jessica's checklist replies)
2. `website-outline-and-copy.md` (Jessica's outline and copy)
3. `brand-guide.md` (colors, fonts, tone; written for slides)

---

## 1. Intent

A Creative Leap is Jessica Flowers' Phoenix-based consulting and training practice. It offers creative, trauma-informed program development, curriculum design, evaluation, facilitation and training for nonprofits and human-serving organizations. She also sells trauma-informed T-shirts (Printify) and printable PDFs (Etsy).

The new site **replaces acreativeleap.com**. It is built for one main visitor: **a nonprofit executive deciding whether to work with Jessica**. In one scroll of the home page they should be able to say who she is, what she offers, why she's credible, and how to reach her.

The site has to feel like Jessica's work: playful professionalism, warm, creative and hands-on. It should never feel clinical or corporate. Her own words for it: her printed materials, but "more bold and active."

## 2. Goals, non-goals, anti-goals

**Goals**
- A light home page that still makes the offer, the beliefs and the credentials unmistakable.
- A consulting page that sells: services, trainings, real project stories, and an easy next step.
- A signature look: the logo and hero *paint* onto the screen at load, the page keeps painting in as you scroll, and the cursor has a subtle brush effect.
- Contact is never more than one click away.
- Fast on phones (most visitors arrive from a business card, social post or email), accessible, and calm.

**Non-goals**
- No CMS. Content lives in files in the repo. Updates go through Lucas.
- No e-commerce or checkout. Tees and PDFs link out to Printify and Etsy. Organization licenses go through the contact form.
- No email list or newsletter (Jessica: "no email list right now").
- No booking or scheduling integration (Jessica: "contact form instead").
- No blog and no analytics for launch.

**Anti-goals** (failures even if the site technically works)
- **Confusing.** Tiny or clever nav, mystery-meat interactions, text you have to wait for. The reference sites that went this way were the ones Lucas and Jessica disliked.
- **Flat.** Clear but lifeless, like Ladder.
- **Wordy.** Too much text, like Alphachimp.
- **Unsafe-feeling motion.** Anything flashing, sudden or hard to stop. The audience works with trauma.
- **Off-brand.** Stock photos, generic AI-SaaS styling, or recoloring Jessica's artwork.
- **"Rooted & Reaching" as a theme.** It stays only as a training name. No section, color scheme or visual idea is built on it.

## 3. Constraints

- **Hosting:** Vercel **free Hobby plan**, on Jessica's own Vercel account, at her domain (acreativeleap.com). Lucas provides account access after the site is built and approved. Everything chosen must fit the Hobby plan.
- **Contact email:** jessica@acreativeleap.com.
- **Accessibility:** WCAG AA contrast (body text 4.5:1). Alt text on every image. Captions on the reel. Full support for "reduce motion". Keyboard navigable.
- **Brand:** colors and fonts as specified in section 7. Jessica's logo art is never recolored, except the white dark-background versions she asked us to make.
- **Copy:** Jessica's text is used as written. The builder doesn't rewrite her copy. Trimming for layout is fine; changing meaning is not.

## 4. Approaches considered

### Site stack
| Option | Trade-off | |
|---|---|---|
| **Astro, static output** | Shared layout and components across 7 pages, ships plain HTML with near-zero JS, and only the effects load scripts. Vercel deploys it with no config. | **Chosen** (Claude's call; Lucas left the stack to Claude) |
| Plain HTML/CSS/JS | No build step, but the nav and footer are copied by hand into every page and drift over time. | Passed over |
| Next.js | Capable, but visitors download a React runtime the site doesn't need, which costs phone performance. | Passed over |

### Contact form
| Option | Trade-off | |
|---|---|---|
| **One Vercel serverless function + Resend** | Free (3,000 emails/month), sends from her own domain, reply-to is the visitor, no third-party branding. Needs an API key and DNS records at deploy. | **Chosen** (Claude's call; Lucas approved the approach) |
| Formspree | No code, but the free tier caps at 50 messages/month and shows its branding. | Passed over |

### Paint-on effect
| Option | Trade-off | |
|---|---|---|
| **SVG brush-stroke mask** | Several thick, textured stroke paths sit over the image as a mask and "draw" in with `stroke-dashoffset`, revealing the image stroke by stroke. Tiny, sharp at any size, cheap on phones, and finished art is guaranteed under reduce-motion. | **Chosen** (Claude's call) |
| Canvas/WebGL paint simulation | Most "real" looking, but heavy, power-hungry on phones, and complex. | Passed over |
| Pre-rendered video or animated WebP of the paint-in | Exactly controllable, but large files and soft edges, and it can't adapt to layout. | Passed over |

## 5. Decisions so far

Made with Jessica and Lucas:
- **Section name:** "We Believe" (not "Why We Leap"). The nav uses it.
- **Hero copy, exactly:** headline "What if we embraced our creativity? *to create healthier, happier people and places!*"; subhead "Creative Leap offers creative, responsive approaches to support individuals and organizations."
- **Core beliefs (five):** Trauma Informed, Collaborative, Inclusive, Strengths Based, Fun, each with Jessica's one-line definition, under the lead-in "When you work with Creative Leap you can be sure the process and the product will be:".
- **Green buttons:** dark text (`#2e2e2e`) on Fresh Green, never white (white fails contrast at about 2.5:1).
- **Logo color:** her logo stays as made (the wordmark is Soft Purple `#674572`). Plum stays the heading/nav/footer color.
- **Collaborator logos:** cleared to use, Disney included.
- **Organization licensing:** a link to the contact form with clear "contact Jessica about an organization license" wording. No checkout.
- **Stores:** tees go to Printify (https://a-creative-leap.printify.me/), PDFs to Etsy (https://acreativeleap.etsy.com). Product images are taken from those stores.
- **Form fields:** name, email, message only.
- **No** booking link, email list, newsletter or free signup download.
- **Photo consent** for the children and students photos: confirmed. Sample-work claims (AZ ACEs, AZCASE "first in the country"): confirmed accurate.

## 6. Site map and navigation

**Top nav:** logo (to home) · We Believe · Work With Us · Shop · **Let's Talk** (button, always visible; the nav stays fixed on scroll). On phones, the three links collapse into a menu and the Let's Talk button stays visible beside it.

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Who, beliefs, three offers, trust, podcast, creative invitation, call to action |
| `/#we-believe` | (home anchor) | Nav target for "We Believe" |
| `/work-with-us` | Work With Us | The page that sells consulting and trainings |
| `/shop` | Shop | Two sections: Tees (`#tees`) and Digital Downloads (`#downloads`). "Shop" in the nav goes here. |
| `/lets-talk` | Let's Talk | Contact form |
| `/meet-jessica` | Meet Jessica | Bio, highlights, resume, podcast list (footer link) |
| `/choreography` | Choreography | Dance bio, reel, photos (footer link) |

The outline lists Tees and Downloads as two pages. One `/shop` page with two anchored sections is my call: it's lighter, and the footer still links to each anchor.

## 7. Visual system

**Colors** (brand guide, with the uses from Jessica's outline):

| Token | Hex | Use |
|---|---|---|
| Deep Plum | `#821b60` | Headings, nav, footer background, full-bleed section dividers |
| Soft Purple | `#674572` | Section bands, cards, quote blocks, closing call to action |
| Fresh Green | `#6cb83a` | Primary buttons (dark text), action moments |
| Light Green | `#9bd46e` | Inner corner ring only (from her samples) |
| Steel Blue | `#3c557c` | Links, icons, secondary (outline) buttons, eyebrow labels |
| Charcoal | `#2e2e2e` | Body text; text on green |
| Warm Gray | `#f5f4f0` | Soft page background alternative |
| Plum Tint | `#f3e6ef` | Highlight boxes, alternating sections |
| White | `#ffffff` | Main background; text on plum and soft purple |

**Type:** Caveat Brush for titles and big moments (mixed case), Oswald for small all-caps eyebrow labels (in steel blue), Nunito Sans for headings, body and UI. All three come from Google Fonts. Self-host them for speed.

**Motifs from Jessica's own materials** (the Master Template and the Facilitator Kit in `docs/source/design-samples/`):
- **Corner rings:** three concentric quarter-circles in plum, green and light green, tucked into a corner.
- **Paint swashes:** big dry-brush strokes in plum, steel blue or green behind headers.
- **Single-line white drawings** on solid green painted circles (her brain drawing).
- **Plum circles** holding white step numbers, and big plum numerals on outlined 2×2 cards.
- **Rounded, softly textured cards:** sage for sidebars, plum tint for notes. "Try asking" callouts with a green icon band.
- **A two-tone footer stripe:** soft purple, then green.
- **Collage materials:** washi tape in brand colors, torn cream paper, a paper clip. Paper grain stays very faint.

**Making it "more bold and active" than print:** bigger Caveat Brush headlines and more saturated color blocks. The rings and drawings animate. Photos are "taped" onto the page with a washi strip at a slight tilt, sprinkled through sections, never in one collage block. Full-bleed plum and soft-purple bands with torn-paper edges separate sections.

**Logo files** (`docs/source/assets/logo/`, 500×500):
- color on transparent: light backgrounds
- color dancer + white wordmark: plum and soft-purple backgrounds
- all-white: small or busy spots, such as over photos

The color-dancer version has a few stray white pixels near the dancer's hand by the "A". Clean them up when preparing the asset. The art is fine at nav and footer sizes; don't scale it up for a large hero.

**Layout:** generous white space, rounded cards and buttons, mobile first, one clear next step per screen.

## 8. Motion and interaction

**Guardrails** (these override everything below):
- At most one animated effect in view at a time. Motion is decoration only; no content waits on it.
- Calm, slow easing. Nothing flashes, loops endlessly in view, or moves suddenly.
- `prefers-reduced-motion: reduce` shows every finished state instantly and turns off the cursor effect.
- Text is always readable immediately. Only images, the logo, rings and drawings animate.

**1. Painted on at load.** The logo, then the hero image, paint in with the SVG brush-stroke mask over about 1.2–1.8s. It plays once per session; on later page views, everything is shown already finished. The page is usable during the animation.

**2. Painted as you scroll.** As each section enters the viewport, its photo or illustration paints in the same way. Corner rings draw in with a stroke animation, and single-line drawings draw themselves. Each element plays once (IntersectionObserver).

**3. Cursor effect.** A soft, short, fading brush-like trail in brand colors follows the pointer. Links and buttons get a gentle hover change, such as a painted underline swash. It only runs on fine-pointer devices, never blocks clicks or text selection, and is off under reduce-motion.

**Podcast cards:** swipeable with visible arrows, at the visitor's own pace. No auto-rotation.

The motion details (timings, easing, which stroke shapes) are left to the builder, within these rules.

## 9. Page by page

Copy below marked "verbatim" comes from the source files exactly. Anything not marked is a description for the builder.

### Home (`/`)
1. **Hero:** painted-on logo and hero image. Headline and subhead verbatim (section 5). Buttons: **Work With Us** (green → `/work-with-us`) and **Visit the Shop** (steel-blue outline → `/shop`). A scroll cue sits at the bottom.
   *Hero image:* builder's choice from the photo set. The candidates are `Sticky Notes Jessica.jpg` (joyful, playful) or a workshop shot.
2. **Credentials line, just under the hero:** "Certified ACEs Trainer · Certified Healing Centered Engagement Practitioner · 20+ years with youth-serving and arts nonprofits", in Oswald.
   *My call:* this keeps credentials on the light home page, an earlier goal. The wording comes from her signature and resume.
3. **We Believe** (`#we-believe`): Jessica's intro line from the outline, then her lead-in and the five beliefs as rounded cards with hand-drawn icons that paint in on scroll. Her definitions are short enough to show in full on the cards.
4. **Three ways to work with us:** three cards, side by side on desktop and stacked on phones. Copy verbatim from the outline:
   - Collaborative Consulting → "See our work" → `/work-with-us`
   - Trauma-Informed Tees → "Shop tees" → `/shop#tees`
   - Digital Downloads → "Browse downloads" → `/shop#downloads`
5. **Trusted by:** a strip of collaborator logos: Disney, Paws for Youth, ICAN, Desert Foothills Library, AZ ACEs Consortium, AZ Center for Afterschool Excellence. One testimonial goes under it once testimonials exist (see placeholders).
   *Logo files (my call):* we don't have them yet. The builder collects each from the organization's own website, preferring SVG. All are shown in one tone (charcoal or white) so the strip stays calm. Any logo that can't be found well is set as the organization's name in Oswald. Lucas cleared all of them for use.
6. **As Heard On:** a single featured card for The Unvarnished Edit, S2 E16. It has the cover art, a one-line summary drawn from Jessica's summary, and a Listen button (YouTube link, new tab). It becomes swipeable cards once there are 2+ episodes. Heading options are in the outline; use "As Heard On".
7. **Creative invitation:** "What can you create today?" with the four prompts and the share invitation (#WhatWillYouCreate, @acreativeleap), verbatim from the outline. Add a "sharing is optional" line.
   *My call:* the prompts ship now. The share paragraph (which names Instagram, Facebook and @acreativeleap) follows the placeholder rule: it only appears once her Instagram link is in the data file, so it never points to an account that doesn't exist yet. This is the most playful block: doodle drawings and washi-taped workshop art photos. Use the first hashtag option, #WhatWillYouCreate.
8. **Closing call to action:** "Ready to leap?" plus the outline's copy and a **Let's Talk** button, on a full-width soft-purple band.

### Work With Us (`/work-with-us`)
1. **Intro:** headline "Collaborative Consulting". Copy verbatim: "Every project starts with listening. We learn what's already working, bring the right people to the table, and build solutions together."
2. **Services:** the five services with their one-line descriptions from the outline (Program Development, Curriculum Design, Data & Evaluation Systems, Creative Facilitation, Trauma-Informed Training). Use her numbered-card style.
3. **Trainings:** the outline's intro copy, then three example trainings (who it's for, what participants leave with):
   - Rooted & Reaching (outline)
   - Beyond the Behavior (outline)
   - Trauma-Informed Basics (content file)

   **Formats:** in person or live virtual. Closing line from the outline: "Don't see what you need? We also build custom trainings around your goals."
4. **Sample work:** four project cards: Paws for Youth, Desert Foothills Library, AZCASE, AZ ACEs Consortium. Each card shows the organization, a one-line summary and its photo; Desert Foothills Library has none, so use a texture or drawing there. Tapping opens the full story, verbatim from the content file, in an expanding panel, so the page stays light.
5. **Collaborators:** the same logo strip as home.
6. **In their words:** testimonials (placeholder; see section 11).
7. **Closing call to action** to Let's Talk.

### Shop (`/shop`)
- **Trauma-Informed Tees** (`#tees`): headline "Wear the Message" and copy verbatim from the outline. Show 3–4 featured tees, each with an image and one line, plus a "Shop all tees →" button to Printify (new tab).
- **Digital Downloads** (`#downloads`): headline "Take-Home Tools" and copy verbatim from the outline. Show 3–4 featured downloads, each with a preview, who it's for and one line, plus a "Browse downloads on Etsy →" button (new tab). Include the Creative Arts Facilitator Kit.
- **Organization license line** under downloads: "Using this with a whole team or organization? Contact Jessica about an organization license." It links to `/lets-talk?topic=license`, which pre-fills the message with "I'm interested in an organization license for…".
- **Products:** a hand-curated data file, one entry per product with title, one line, image and store URL. Images are downloaded once from the store listings and saved in the repo. No live store API. *My call:* store APIs need keys and break, and 3–4 items per line don't change often. The builder picks the featured items from what's currently listed.

### Let's Talk (`/lets-talk`)
- Headline "Let's Talk" and the outline's copy, verbatim, including "We'll get back to you within two business days."
- **Form:** Name, Email, Message.
  - Inline validation.
  - A hidden honeypot field catches spam.
  - It submits without leaving the page and then shows a friendly confirmation.
  - If sending fails, it shows a message with her email address so the visitor's note isn't lost. The form keeps what they typed.
- Beside the form: jessica@acreativeleap.com as a mailto link.
- The `?topic=license` query pre-fills the message (see Shop).

### Meet Jessica (`/meet-jessica`)
Written in first person ("I").
- Headshot (`Jessica Flowers Headshot.jpg`), and the draft bio from the outline.
- **Highlights:** her certifications, 20+ years with nonprofits, BA Theatre (ASU), her Gallup strengths, and key projects. Source: the resume.
- **Download my resume (PDF):** `Jessica Flowers Resume.pdf`. <!-- OPEN: confirm with Jessica that publishing her personal email and phone in the PDF is OK -->
- An "I also dance" link → `/choreography`.
- **Podcasts & Press:** one entry for now.
- The `Free Arts keynote speech.jpg` photo fits here.

### Choreography (`/choreography`)
- Headline "Choreography". The bio is verbatim from the content file (it's longer than the outline's 3–4 sentences, so use it as written).
- **Reel:** a YouTube/Vimeo embed near the top with captions (placeholder until the link arrives).
- **Gallery:** 4–8 photos (placeholder). Until photos arrive, her painting `color of dance.jpg` (the source of the logo figure) carries the page.
- **Booking line** from the outline: "Interested in choreography for your production or event? Let's talk." It links to `/lets-talk`.

### Footer (every page)
- Three columns:
  - logo and a one-line tagline
  - Work With Us · Shop Tees · Digital Downloads · Let's Talk
  - Meet Jessica · Choreography · email · LinkedIn (+ Instagram once it exists)
- Bottom line: "© 2026 A Creative Leap · Phoenix, Arizona", plus the two-tone soft-purple/green stripe.
- The tagline is my call: use the subhead's "creative, responsive approaches to support individuals and organizations" unless Jessica supplies one.

## 10. Contact form: technical

- `POST /api/contact` is a Vercel serverless function (Node). It validates the fields, drops honeypot hits, and caps lengths.
- It sends through **Resend**:
  - from `website@acreativeleap.com` (or another address on her domain)
  - to `jessica@acreativeleap.com`
  - `reply_to` set to the visitor's email
  - a plain subject: "New message from the website: {name}"
- **Secrets:** a `RESEND_API_KEY` environment variable in Vercel. Nothing secret goes in the repo.
- **At deploy:** verify acreativeleap.com in Resend, which means adding its SPF/DKIM DNS records where the domain's DNS is managed.
- **Free tiers:** fits Vercel Hobby and Resend's free tier (3,000 emails/month, 100/day).

## 11. Content still missing, and placeholders

Jessica still owes testimonials, choreography photos, the choreography reel and an Instagram link. She'd also like a larger or vector logo, but it's optional.

**Placeholder rule:**
- Missing content lives as **empty entries in the data files**, not as lorem ipsum in the markup.
- Any section whose data is empty is **left out of the production build entirely**: no testimonials block, no reel, no Instagram icon. The choreography gallery falls back to the painting.
- In local dev, those sections render as clearly labeled dashed boxes ("Placeholder: testimonials — Jessica sending"), so layout and sizing can be reviewed.
- The production build prints a warning listing every omitted section. Nothing placeholder-looking can ship by accident.

The living list stays at the bottom of `experience-and-design-language.html` ("Deliverables Jessica still owes us"). Update it as items arrive.

## 12. Assets

Everything is in `docs/source/`. The build copies what it uses into the site and resizes or optimizes it there; the originals stay untouched.
- **Photos** (`assets/photos/`, 22 full-size images): `content-from-jessica-2026-11-29.md` has a table of what each shows and a suggested use. Every photo needs alt text. Serve them as responsive, modern formats (Astro's image pipeline).
- **Podcast cover:** `assets/podcast/the-unvarnished-edit-cover.jpg`.
- **Resume:** `assets/documents/Jessica Flowers Resume.pdf`. It contains her personal email and phone. Lucas to confirm with Jessica that it's fine to publish as-is.
- **Design samples** (`design-samples/`): the Master Template, the notebook textures (washi tape, torn paper), the Facilitator Kit and the extracted motif images. Use them as reference and for textures. The rings and brush strokes should be rebuilt as SVG, not used as bitmaps.
- **Repo icon:** replace the rose-red placeholder `assets/icon.svg` with an on-brand mark.

## 13. Quality bar

- **Lighthouse on mobile:** performance 90+, accessibility 95+.
- **Contrast:** WCAG AA throughout. Check the soft purple and green combinations specifically.
- **Every page works:**
  - with JavaScript disabled, except the form's inline submit (which falls back to a normal POST)
  - with reduce-motion on
  - at 360px wide
- Meta titles and descriptions, an Open Graph image, a favicon, and a sitemap.

## 14. Left to the builder

- Motion details: timings, easing, the stroke shapes for the masks and the trail's look, all within section 8's rules.
- Exact layout, spacing and responsive breakpoints.
- Which photo goes where (the content file suggests uses), and which 3–4 products to feature.
- Hand-drawn icons for the five beliefs, and the doodles. Draw them as single-line SVGs in her style.
- The component structure and the data-file format.

## 15. After the build

1. Lucas reviews the first draft. Run Impeccable on the built site only.
2. Lucas provides Jessica's Vercel account. Deploy on the Hobby plan, add `RESEND_API_KEY`, verify the domain in Resend, and point acreativeleap.com at Vercel. The old site comes down at cutover.
   - **Keep her email working:** jessica@acreativeleap.com already receives mail. At cutover, find where the domain's DNS is managed and **add** the Vercel and Resend records alongside the existing mail (MX) records; never replace them.
   - **Redirect old links:** before cutover, list the current site's pages (for example, any license or product pages the Facilitator Kit points to) and add Vercel redirects from each old path to the closest new page.
3. Send a test message through the live form to confirm delivery to jessica@acreativeleap.com.
