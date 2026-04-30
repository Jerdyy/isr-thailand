# ISR (Thailand) — Website

A luxury minimal, Dior-inspired hospitality brand site built on **Next.js 14** + **Sanity CMS**.

---

## Stack

- **Next.js 14** (App Router, TypeScript, Tailwind CSS)
- **Sanity v3** — embedded Studio at `/studio`
- **Cormorant Garamond + Inter** typography (Google Fonts via `next/font`)
- **Resend** (optional) for inquiry email delivery

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Verify environment variables

`.env.local` is already populated with the Sanity project ID:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=o5j0cm9b
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01
```

### 3. Run the dev server

```bash
npm run dev
```

- Frontend: <http://localhost:3000>
- Sanity Studio: <http://localhost:3000/studio>

The first time you open `/studio`, log in with the Sanity account that owns project `o5j0cm9b`.

---

## Editing Content

Open `/studio` in your browser. You'll see:

- **Site Settings** — logo, contact info, languages (singleton)
- **Homepage** — hero copy, statement, CTA copy, sustainability copy (singleton)
- **Categories** — product categories shown on the homepage Collection grid
- **Products** — individual products linked to a category and brand
- **Brands / Maisons** — partner brand logos shown on the homepage
- **Projects** — case studies / portfolio entries
- **Solutions** — the 3 pillars (Hospitality / Custom & Bespoke / Sustainable)
- **Pages** — flexible page builder for ad-hoc pages

> The site renders with hardcoded fallback content until you start adding documents. Once you add a real Solution, Project, Category, or Brand, it replaces the fallback automatically.

---

## Project Structure

```
ISR/
├── preview/                      # Original HTML design preview (reference)
├── public/                       # Static assets (logo, etc.)
├── sanity/
│   └── schemas/                  # Content models
├── sanity.config.ts              # Studio config
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Root layout (header + footer)
│   │   ├── page.tsx              # Homepage
│   │   ├── globals.css
│   │   ├── studio/[[...tool]]/   # Embedded Sanity Studio
│   │   └── api/inquiry/          # Lead capture endpoint
│   ├── components/               # Header, Footer, Hero, Sections...
│   ├── lib/
│   │   ├── types.ts              # TypeScript types for CMS data
│   │   ├── fallback.ts           # Default content when Sanity is empty
│   │   └── luxe.ts               # Renders *italic* in serif headlines
│   └── sanity/                   # Client, queries, image URL builder
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

---

## What's Built (Phase 1)

- ✅ Homepage matching approved Dior-style design preview
- ✅ Sanity Studio with full content schemas
- ✅ Header / Footer / TopBar with bilingual indicator
- ✅ Lead capture API route at `/api/inquiry`

## What's Next (Phase 2)

- Inner pages: About, Solutions detail, Collection (category + product), Projects detail, Sustainability, Contact (form)
- Internationalization (EN / TH / ZH)
- Catalogue PDF download
- Project case-study templates
- E-commerce (Phase 3)

---

## Inquiry Form Email Delivery

The `/api/inquiry` endpoint logs submissions to the console by default. To deliver
real emails, sign up at [resend.com](https://resend.com), then add to `.env.local`:

```bash
RESEND_API_KEY=re_xxxxxxxxxxx
INQUIRY_EMAIL_TO=somruetai.cherry@isrthailand.com
```

The endpoint will switch from log-only to real delivery automatically.

---

## Deployment

Recommended: **Vercel** (Next.js native).

1. Push this repo to GitHub.
2. Import into Vercel.
3. Set the same env vars in Vercel's project settings.
4. Add `https://your-domain.vercel.app/studio` to Sanity's **CORS Origins** at <https://www.sanity.io/manage>.

---

## Notes

- The `/preview/` folder contains the original static HTML design preview — kept for reference.
- The hero image is a placeholder (Unsplash crystal close-up). Replace via Studio → Homepage → Hero Image.
- Brand logos and product photos sourced from the existing `isrthailand.com` are referenced by URL; once you upload high-res versions to Sanity, they'll be replaced automatically.
