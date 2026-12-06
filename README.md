# Alike Clone (Next.js)

A clean, modular Next.js (App Router + TypeScript + Tailwind CSS v4) clone of the **Alike** landing page (`welcome.alike.page`).

## Features

- **Floating Pill Navigation (`Header`)**: Responsive desktop & mobile navigation with a scroll-activated `alike.page/` claim bar and cycling placeholder names.
- **Hero Section (`HeroSection` + `HeroLiquidCanvas`)**: Full-viewport hero with WebGL liquid-glass slide transitions across 4 creator portraits, gradient scrim, headline, and interactive domain claim form.
- **3D Perspective Carousel (`MagazineCarouselSection`)**: Spring-physics curved 3D card carousel with drag, wheel, button navigation, and auto-advance.
- **Page & Store Feature Playlists (`PageFeatureSection`, `StoreFeatureSection`)**: Interactive vertical progress playlists paired with synchronized feature previews.
- **Infinite Product Marquee & Platform Icons (`ProductMarquee`, `PlatformIcons`)**: Smooth CSS marquee showcasing digital products and creator platform integrations.
- **Grow Analytics Grid (`GrowFeatureSection`)**: Three-column analytics feature showcase.
- **FAQ Accordion & Cookie Banner (`FaqSection`, `CookieBanner`, `Footer`)**: Accessible animated FAQ accordion, footer navigation, and persistent cookie consent banner.

## Project Structure

```text
├── public/
│   └── images/                  # Static images, brand SVGs, and icons
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme tokens, typography rules, and animations
│   │   ├── layout.tsx           # Root layout, Geist font, metadata, Header, CookieBanner
│   │   └── page.tsx             # Landing page composition
│   ├── components/
│   │   ├── layout/              # Header, Footer, CookieBanner
│   │   ├── sections/            # Hero, MagazineCarousel, Page, Store, Grow, FAQ
│   │   └── ui/                  # ExampleNamePlaceholder, FeaturePlaylist, FeatureVisual, Icons
│   └── data/
│       ├── landing.ts           # Page sections, products, carousel cards, and FAQ content
│       └── navigation.ts        # Header, mobile menu, and footer links
├── .dev/                        # Reference static dump (gitignored)
├── .gitignore
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the development server with Turbopack
- `npm run build` — Create an optimized production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Deploying on Vercel

This project is pre-configured for zero-config Vercel deployment:

- **Self-hosted Geist font (`geist/font/sans`)**: Bundles `Geist` locally via `next/font/local` with zero external font requests or layout shift.
- **Vercel Image Optimization**: Uses `next/image` with `avif`/`webp` formats enabled in [next.config.ts](next.config.ts).
- **SEO & Security Headers**: Includes dynamic `robots.ts`, `sitemap.ts`, `not-found.tsx`, `poweredByHeader: false`, and strict security/cache headers.
- **Environment variables**: Optional `NEXT_PUBLIC_SITE_URL` (falls back automatically to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`).

