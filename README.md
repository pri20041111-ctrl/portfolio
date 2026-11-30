# Princy Acharya — AI Marketing Portfolio

Production portfolio website for Princy Acharya, an AI-powered digital marketing strategist helping small businesses improve visibility, attract customers, and grow with practical marketing systems.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Manrope, Cormorant Garamond, and Allura typography
- Lucide icon system
- Vercel-ready Node.js 22 runtime

## Project structure

```text
app/                    Routes, metadata, and global styles
components/
  effects/              Browser-side visual behavior
  forms/                Interactive forms
  layout/               Header and footer
  sections/             Reusable page sections
  shared/               Small shared site primitives
  ui/                   Framework UI primitives
config/                 Brand, navigation, and site-wide configuration
content/                Services, articles, and editorial content
public/
  brand/                 Favicon and brand marks
  images/                Site imagery and placeholders
```

## Local development

Install dependencies:

```powershell
npm install
```

Start the development server with hot reload:

```powershell
npm run dev
```

Build and preview the production application locally:

```powershell
npm run build
npm start
```

The development server uses [http://localhost:3000](http://localhost:3000) by default. To use port 4175, run `npm run dev -- --port 4175`.

## Common updates

- Brand identity, contact details, navigation, and booking destination: `config/site.ts`
- Services and blog content: `content/index.ts`
- Global visual system and responsive rules: `app/globals.css`
- Public brand assets: `public/brand/`
- Profile and supporting imagery: `public/images/`

Keep page-specific markup inside its route and extract a component only when it is reused, interactive, or complex enough to benefit from an isolated interface.

The website-ready handcrafted logo is stored as an optimized transparent WebP at `public/brand/princy-acharya-logo-handcrafted.webp` and selected through `config/site.ts`. The supplied master artwork remains available in the original project source attachment outside the production `public` directory.

## Quality checks

Before publishing:

```powershell
npm run build
```

Verify the primary routes (`/`, `/about`, `/services`, `/blog`, and `/contact`) at desktop and mobile widths. Do not commit generated `.next/` output.

## Vercel deployment

Import the repository into Vercel and use the automatically detected defaults:

- Framework Preset: **Next.js**
- Root Directory: `./`
- Build Command: `npm run build`
- Output Directory: Next.js default (`.next`); do not override it
- Install Command: `npm install`
- Node.js Version: `22.x`

No custom Vercel environment variables are required when Vercel system environment variables are enabled. The site automatically uses `VERCEL_PROJECT_PRODUCTION_URL` for canonical metadata, while the contact form uses the visitor's current deployment origin. Set `NEXT_PUBLIC_SITE_URL` only when you want to force a specific custom domain. Pushes to the connected production branch will trigger new deployments automatically.
