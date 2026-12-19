# MCX Trading Tips and Solutions — MCX Commodity Advisory Static Website

Production-ready static website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **`lucide-react`**, configured for pure static HTML export (`output: 'export'`).

## Quick Start

```bash
npm install
npm run dev
```

## Static Production Build

```bash
npm run build
```

This generates a standalone static site inside the `out/` directory with zero server runtime dependencies, ready for **Vercel**, **Cloudflare Pages**, **Netlify**, or any static CDN.

## Customizing Brand & SEBI Compliance Details

All branding, contact info, WhatsApp prefill text, SEBI/BSE placeholder details, service packages, illustrative sample calls, testimonials, and grievance board figures live in a single file:

- `src/data/siteConfig.ts`

## Lead Capture Integration

Both the inline Hero enquiry form and the 8-second / CTA Lead Modal submit through `src/lib/forms.ts`:

- **Demo Mode (default):** When `NEXT_PUBLIC_WEB3FORMS_KEY` is unset, submissions validate inputs and show a realistic simulated confirmation with a reference ID.
- **Live Mode:** Add `NEXT_PUBLIC_WEB3FORMS_KEY=<your-key>` to `.env.local` or your hosting provider's environment variables to route enquiries through Web3Forms.
