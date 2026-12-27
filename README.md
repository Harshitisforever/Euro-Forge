# Euro Forge website

Next.js App Router website for Euro Forge, an automotive hand-tools manufacturer and exporter based in Jalandhar, India.

## Local development

Requirements: Node.js 20.9+ and npm.

```sh
npm install
npm run dev
```

The site runs at `http://localhost:3000`. To verify a production build:

```sh
npm run build
npm run start
```

## Enquiry email delivery

The enquiry form validates in the browser and at `POST /api/enquiry`. With Resend configured, it sends the enquiry to Euro Forge and an acknowledgement to the customer. Without the required server-only environment variables the endpoint returns HTTP 503 with direct contact options; it does not display a false success.

Copy `.env.example` to `.env.local` for local work and configure:

- `RESEND_API_KEY`: private Resend API key. Never expose it with a `NEXT_PUBLIC_` prefix.
- `CONTACT_RECEIVER`: Euro Forge inbox that receives enquiries.
- `ENQUIRY_FROM_EMAIL`: sender address on a domain verified with Resend, such as `Euro Forge <enquiries@euroforge.co.in>`.
- `NEXT_PUBLIC_SITE_URL`: canonical site origin, set to `https://www.euroforge.co.in` in production.

Verify `euroforge.co.in` in Resend, then set the three email values in Netlify's **Site configuration → Environment variables**. Deploy again after setting them. No Gmail App Password is needed.

## Netlify deployment

The project uses the official `@netlify/plugin-nextjs` build plugin declared in `netlify.toml`.

1. Import this repository into Netlify.
2. Set the build command to `npm run build` (also configured in `netlify.toml`).
3. Configure the environment variables above in the Netlify site settings. For local testing, add the same email variables to `.env.local`.
4. Deploy and verify all routes, the original catalogue PDF and email delivery.

No deployment has been run from this workspace.

## Assets and replacement instructions

The workspace did not include source photographs, a logo, certificate documents or WhatsApp QR image. The homepage hero uses the supplied illustrative wrench model described below; it is not represented as a Euro Forge product. The catalogue page embeds the supplied PDF at `public/assets/catalogue/Catalogue.pdf`. The site uses clearly labelled visual placeholders instead of claiming unrelated images or fabricated documents are Euro Forge assets.

Place supplied and approved assets under `public/assets/` using these names:

```text
brand/euroforge-logo.png
hero/hero-tools.webp
hero/hero-tools-mobile.webp
products/{wheel-nut,cross-wheel,angle-socket,l-shape,tubular,spark-plug,drive-tools,workshop}/EF-{reference}.webp
models/EF-{reference}.glb
manufacturing/{factory-campus,factory-machinery,factory-cnc,factory-lab}.webp
processes/{forging,machining,heat-treatment,plating,grinding,inspection}.webp
resources/company-profile.pdf
resources/factory-walkthrough.pdf
resources/manufacturing-overview.pdf
customers/{approved-customer-photo}.webp
catalogue/Catalogue.pdf
catalogue/catalogue-cover.webp
certificates/{iso-9001,iso-45001,iso-14001}.pdf
contact/whatsapp-qr.png
```

Paths are centralized in `src/data/assets.ts`; product image and model paths are generated from the product data in `src/data/products.ts`. Approved product images and matching GLB files are detected from the names above; no model is loaded unless its file exists. Use compressed, correctly oriented GLB files and optimized WebP images. Certificate cards link to local PDFs only when original documents are present; their details still require verification. ISO 14001 is marked pending.

Trade fair records are maintained in `src/data/trade-fairs.ts` and power both the homepage banner and `/trade-fairs`. Customer gallery photographs belong under `public/assets/customers/` and require approval before names or captions are added.

The decorative homepage model at `public/assets/models/hero-tool.glb` is “Combination Wrench (Clean/Dirty)” by Oliver Triplett, sourced from [Sketchfab](https://sketchfab.com/3d-models/combination-wrench-cleandirty-af6cd1168c544d78944b04ad01681317) under the [Creative Commons Attribution 4.0 International licence](https://creativecommons.org/licenses/by/4.0/). Commercial use is permitted with attribution. The visible homepage credit is omitted by design; model provenance is retained here and in the hero viewer's `data-model-credit` attribute. This illustrative model is not a Euro Forge product. The supplied 4.65 MB GLB is used as provided; no additional compression or geometry optimization has been performed.

Product family finish/material notes reflect only the brief supplied for this project. They are explicitly marked on detail pages as family-level information and are not represented as a product-specific technical sheet. No dimensions, weights, sizes, capacities, manufacturing volumes, export markets, customer names or awards were invented.

## Product catalogue

Product definitions live in `src/data/products.ts`. The product index supports search by EF reference, product name and family. Each product has a dedicated route. The original source catalogue remains necessary to add verified dimensions, packing tables and product-specific technical sheets.
# Euro-Forge
