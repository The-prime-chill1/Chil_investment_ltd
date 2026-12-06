# CHIL INVESTMENT LTD

Real estate and property investment site with six scroll-driven 3D chapters, a searchable portfolio, estate pages and an inspection enquiry flow.

## Development

Use Node.js 22.12+ (`.env` is not required).

```sh
npm ci
npm run dev
npm run lint
npm run build
```

With the development server running on port 5173, run `npm run test:browser`. To use another URL or Chrome installation, set `VITE_DEV_URL` or `CHROME_PATH` respectively. Run `npm run test:server` to test the API with stubbed service responses.

## Business content

- Listing data comes from the company’s previous website. Keep published asking prices, per-unit labels, and availability current in `src/data/index.js`. Contact details and chapter copy live in `src/data/site.js`.
- Replace concepts with company-authorised site photography when available. Obtain approval for testimonials and confirm project stages, plot dimensions and amenities before publishing them. Do not add unverified performance or return claims.
- Contact and inspection forms prepare a WhatsApp or email message. They do not store submissions or reserve appointments. The team confirms appointments directly.
- Keep the Privacy Policy and Terms of Use in `src/pages/Policies.jsx` aligned with actual handling of enquiries, retention, hosting and any tools added to the site. Have the company review these policies when its practices change.
- Offer details live in `src/data/promotions.js`. After the offer closes in Lagos time, the homepage stops promoting it and the News page keeps the announcement as an archive.

## Visual assets

`public/logo.jpeg` and `public/founder.jpeg` are reused from the company’s previous site. The 3D models, materials, and renders were authored for this site. The images in `public/visuals` are not photographs of any listed property.

DM Sans and Playfair Display are self-hosted from Fontsource. Production builds include their SIL Open Font Licenses in `font-licenses.txt`.

To regenerate the optimised WebP renders, start Vite and run `npm run render:visuals` with Chrome installed. The render workshop (`visuals.html`) is development-only and not part of the Vite production entry.

## Hosting

Deploy `dist` to Vercel using the Vite preset. `vercel.json` supports direct navigation and refresh on React Router routes.

The `api/` routes are Vercel Functions and also run in Vite development and preview. Configure the following as server-only variables in Vercel and redeploy, or set them in the ignored `.env` file for local development. Never prefix these variables with `VITE_`.

- **Public reviews:** Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for an Upstash Redis database. Vercel integrations that provide `KV_REST_API_URL` and `KV_REST_API_TOKEN` also work. Reviews publish immediately once storage is connected. Open Reviews pages check for new entries every 15 seconds while visible and refresh when visitors return to the tab. Without storage, the site shows the featured client entries and links to private feedback. Add only supplied or client-approved review text and ratings to the featured entries in `src/data/reviews.js`. To remove a reported live review, find its exact entry using the review ID in the Redis list `{chil-reviews}:published` and remove that entry with `LREM`.
- **AI answers:** Set `OPENAI_API_KEY`. `OPENAI_CHAT_MODEL` is optional. Known answers and contact links work without a key. Use a dedicated provider project and enforce an external abuse and spending limit before enabling unrestricted access; the in-process API limit applies per instance.
