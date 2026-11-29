# Deploy A Creative Leap

## Prepare the Vercel project

1. After Lucas and Jessica approve the review build, import the repository into Jessica's Vercel account. Select Hobby, the Astro preset, Node 24.x, and the repository root. Vercel should build with `npm run build` and serve `dist/` with the Node function at `/api/contact`.
2. Add `acreativeleap.com` to Jessica's Resend account. Resend will show the exact sending-domain DNS records. Keep the key private. Set `RESEND_API_KEY` in Vercel for Production and for any Preview environment that will send real mail.
3. Export or record the current DNS zone first. Add the Resend records and wait for Resend to verify sending from the domain. Preserve the existing mailbox MX records. If a proposed SPF record shares a hostname with the existing SPF record, use one correctly merged SPF record for that hostname. Keep the mailbox provider's DKIM records and add Resend's DKIM on the supplied selector.

## Verify the hosted review build

- Load all six public routes and request a missing URL to check the custom 404.
- Check both storefronts and the resume download.
- With JavaScript disabled, open `/lets-talk?topic=license` and confirm the prefill. Submit the form with Jessica's approval and check the success or failure screen. The query-based rewrites in `vercel.json` serve the corresponding prebuilt HTML.
- Check `/sitemap-index.xml`, `/robots.txt`, and the social image. Run Impeccable on the hosted site.
- The old site's public navigation exposed the seven paths in the `redirects` array in `vercel.json`. Before cutover, cross-check the old sitemap and any published resources for other incoming links. Test each existing redirect on the hosted build, including the shop-section anchors.

## Switch the domain

1. Add both `acreativeleap.com` and `www.acreativeleap.com` to the Vercel project. Choose `www.acreativeleap.com` as canonical, with the apex redirecting to it.
2. Apply the web DNS records from Vercel alongside the mail records. If the old web host uses the same hostname, replace only the corresponding web record. Preserve the mailbox MX and mail authentication records.
3. Confirm Vercel provisions TLS and serves the new site on the canonical host. Check the apex redirect and the legacy paths.
4. Send an agreed live test from the site. Ask Jessica to confirm receipt at `jessica@acreativeleap.com` and verify that Reply targets the visitor's email. Verify that her mailbox can still receive ordinary incoming mail.
