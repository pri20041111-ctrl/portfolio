# Princy Acharya — AI Marketing Portfolio

Production portfolio website for Princy Acharya, an AI-powered digital marketing strategist helping small businesses improve visibility, attract customers, and grow with practical marketing systems.

## Technology

- React 19 and TypeScript
- Vinext / Next-compatible App Router
- Cloudflare Workers deployment through ChatGPT Sites
- Manrope, Cormorant Garamond, and Allura typography
- Lucide icon system

## Project structure

```text
app/                    Routes, metadata, global styles, and API handlers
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
worker/                  Cloudflare Worker entry point
scripts/                 Build and Sites runtime tooling
```

The framework-owned `db/`, `drizzle/`, `examples/`, `vendor/`, and connector files remain isolated from the portfolio code so optional platform capabilities can be enabled without restructuring the application.

## Local development

Install the locked dependencies:

```powershell
npm run install:ci
```

Start the development server with hot reload:

```powershell
npm run dev
```

Build and preview the production Worker locally:

```powershell
npm run build
npm start -- --port 4175
```

The production preview is available at [http://127.0.0.1:4175](http://127.0.0.1:4175).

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

Verify the primary routes (`/`, `/about`, `/services`, `/blog`, and `/contact`) at desktop and mobile widths. Do not commit generated `dist/`, `.next/`, `.vinext/`, `.wrangler/`, or `.sites-runtime/` output.

## Deployment

The tracked `.openai/hosting.json` binds this repository to its existing ChatGPT Sites project. Publication is handled through the Sites workflow so the pushed source commit and deployment archive always match.
