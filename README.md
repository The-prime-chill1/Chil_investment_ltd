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

With the development server running on port 5173, run `npm run test:browser`. To use another URL or Chrome installation, set `VITE_DEV_URL` or `CHROME_PATH` respectively.

## Business content

- Listing data comes from the company’s previous website. Keep published asking prices, per-unit labels, and availability current in `src/data/index.js`. Contact details and chapter copy live in `src/data/site.js`.
- Replace concepts with company-authorised site photography when available. Obtain approval for testimonials and confirm project stages, plot dimensions and amenities before publishing them. Do not add unverified performance or return claims.
- Contact and inspection forms prepare a WhatsApp or email message. They do not store submissions or reserve appointments. The team confirms appointments directly.

## Visual assets

`public/logo.jpeg` and `public/founder.jpeg` are reused from the company’s previous site. The 3D models, materials, and renders were authored for this site. The images in `public/visuals` are not photographs of any listed property.

To regenerate the optimised WebP renders, start Vite and run `npm run render:visuals` with Chrome installed. The render workshop (`visuals.html`) is development-only and not part of the Vite production entry.

## Hosting

Deploy `dist` to Vercel using the Vite preset. `vercel.json` supports direct navigation and refresh on React Router routes.
