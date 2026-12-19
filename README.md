# Local Business Website Template

One Next.js + Tailwind project that produces a fast, mobile-first website for any local business.
All content lives in a JSON file, so a new demo takes about 1 to 2 hours.

## Quick start

```bash
npm install
npm run dev -- sample-salon        # preview at http://localhost:3000
npm run build -- sample-salon      # static site written to dist/sample-salon
```

Sample businesses (one per layout family):

| File | Family | Theme |
|---|---|---|
| sample-salon | appointment | rose, serif |
| sample-gym | appointment | ink (dark), condensed |
| sample-cafe | menu | espresso, serif |
| sample-interiors | portfolio | slate, serif |
| sample-plumber | emergency | orange, condensed |

## Make a new demo for a lead

```bash
npm run new -- my-lead-salon appointment     # appointment | menu | portfolio | emergency | gym
# edit data/businesses/my-lead-salon.json
npm run dev -- my-lead-salon
npm run build -- my-lead-salon
```

Then upload the `dist/my-lead-salon` folder to Netlify (drag and drop at app.netlify.com/drop) or Cloudflare Pages.
Check the host's current terms: Vercel's free Hobby plan has been limited to non-commercial use.

## Which family for which business

| Family | Use for |
|---|---|
| appointment | Salon, clinic, gym, tutor, pet care, driving school |
| menu | Cafe, restaurant, bakery, boutique/tailor (list items and prices) |
| portfolio | Photographer, interior designer, contractor, caterer, event services |
| emergency | Repair and home services (call button first) |

Not a fixed rule: the family only changes the hero style, default sections, button wording and form options.
Any family can show any section by listing it in `sections`.

## business.json reference

Required: `family`, `name`, `category`, `tagline`, `description`, `phone`, `address {line, city}`.

Optional blocks (a section is shown only if its data exists):
`services`, `menu`, `packages`, `gallery`, `team`, `process`, `reviews`, `about`, `areas`, `faq`,
plus `hours`, `social`, `rating`, `stats`, `hero`, `form`, `whatsapp`, `email`, `countryCode` (default 91).

Control section order with `sections`, for example `["services", "gallery", "reviews", "contact"]`.
Contact is always added at the end. Rename sections with `sectionTitles`.

### Theme
```json
"theme": { "preset": "teal", "font": "sans", "colors": { "brand": "#0f766e" } }
```
Presets: rose, teal, ink (dark), indigo, espresso, forest, slate, orange.
Fonts: sans, serif, rounded, condensed. Any colour can be overridden with `colors`
(brand, brandContrast, accent, bg, surface, text, muted, border).

### Photos
Put images in `public/photos/<slug>/` and reference them as `/photos/<slug>/1.jpg`
(in `hero.image`, `gallery[].src`, `team[].image`). Without a `src`, a tinted placeholder is shown.
Compress images (under about 200 KB each) before adding them.

### Enquiry form
By default the form opens WhatsApp with the message prefilled, so it works with no backend.
To email submissions instead, set `form.action` to a form service endpoint (for example Web3Forms or Formspree)
and put any required keys in `form.hidden`. Check the service's current free limits.

## Demo mode and going live

`demo.enabled` defaults to **true**. In demo mode the site:
- shows a "Concept demo, not the official website" banner,
- adds `noindex` meta, a `Disallow: /` robots.txt, and a `_headers` file with `X-Robots-Tag: noindex` for Netlify.

When the owner says yes:
1. Replace content and photos with the owner's own.
2. Set `"demo": { "enabled": false }` and add `"siteUrl": "https://their-domain.in"`.
3. Optionally set `schemaType` (for example `BeautySalon`, `Dentist`, `Restaurant`) for better search markup.
4. Build and deploy to the client's domain, registered in the client's name.

## Project layout

```
data/businesses/*.json   one file per business
src/lib/                 types, loader, themes, CTA helpers
src/components/          Hero, Sections, Gallery, EnquiryForm, Chrome
scripts/run.mjs          dev/build for one business and copy to dist/<slug>
scripts/new-business.mjs create a new business file from a starter
```

Sample names, reviews, prices and phone numbers are made-up placeholders. Replace everything before showing a real owner.
# demo-site
