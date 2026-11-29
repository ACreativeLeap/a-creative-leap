# Content still to add

Everything below is hidden on the live site until it exists — no placeholders are shown. Add it when Jessica sends it.

| Item | Where it goes | How to add |
| --- | --- | --- |
| Desert Foothills Library photo ("DFL", the slide-deck image) | Work With Us → sample work card | Put the image in `src/assets/photos/`, then change `photo: 'dfl-logo.webp'` for Desert Foothills Library in `src/data/consulting.ts`, and add its alt text in `projectAlt` in `src/pages/work-with-us.astro`. The card shows the library logo until then. |
| Testimonials (3–5 short quotes: name, title, organization, with permission) | Home "Trusted by" (1 quote) and Work With Us | Fill `testimonials` in `src/data/proof.ts`. |
| Choreography reel (YouTube or Vimeo link) | Choreography page, right column | Set `reelUrl` in `src/data/people.ts`. It replaces the Chicago photo. |
| Instagram link | Footer, and the "share it" invitation on the home page | Set `instagram` in `src/data/site.ts`. The share paragraph appears automatically. |
| Names for the "BB" and "HC" show choir photo sets | Choreography → Show Choir carousel | Update their alt text in `src/data/people.ts` (they show as "Show choir set" now). |
| Larger or vector logo (optional) | Header, footer | Replace `public/logo-nav.webp` and the logo files. |
