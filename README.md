<p align="center">
  <img src="public/logo.webp" alt="SnapIt Events logo" width="110" />
</p>

<h1 align="center">SnapIt Events</h1>

<p align="center">Event Planning &amp; Production · Udupi, Karnataka</p>

<p align="center">
  <a href="https://www.snapitevents.in/"><img src="https://img.shields.io/badge/Website-snapitevents.in-C99A2E?style=for-the-badge" alt="SnapIt Events website" /></a>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=20232A" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5" />
  <img src="https://img.shields.io/badge/Hosted_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Hosted on Vercel" />
</p>

The public website for [SnapIt Events](https://www.snapitevents.in/), an event planning and production business based in Udupi, Karnataka. The site presents the company's services, work gallery, service areas, contact details, and legal pages.

## 🧰 Technology

- React 18 and TypeScript
- Vite
- Tailwind CSS and shadcn/ui components
- React Router for page navigation
- Supabase for gallery content and admin gallery operations
- Vercel for production hosting

## 🚀 Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite serves the development site at [http://localhost:8080](http://localhost:8080).

### 🔐 Environment variables

Gallery features use a Supabase project. Create a `.env.local` file in the project root with the project URL and public anon key:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Use the public anon key with suitable Supabase Row Level Security policies. Never put a Supabase service-role key or other private credentials in frontend environment variables, source files, or GitHub.

## 📦 Common commands

```bash
npm run dev       # Start local development server
npm run build     # Build the site and generate crawlable route HTML
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
npm test          # Run the Vitest test suite
```

The build writes production files to `dist/`. The SEO generation step creates static HTML for the main routes and the service-area routes so search crawlers can read page content without relying on client-side rendering alone.

## 🗂️ Project structure

```text
src/
  components/       Shared page sections, navigation, footer, loader, and UI components
  data/             Location-specific service page content
  hooks/            Theme, responsive layout, toast, and animation hooks
  lib/              Supabase client and shared utilities
  pages/             Home, services, gallery, contact, legal, admin, and location pages
  App.tsx            App providers and route definitions
  main.tsx           React entry point
public/
  robots.txt         Crawler rules and sitemap location
  sitemap.xml        Public page URLs and last-modified dates
  logo.webp          Public brand logo and favicon assets
scripts/
  generate-seo-pages.mjs  Generates crawlable HTML for production routes
```

## 🔎 SEO pages and sitemap

Location-page content is maintained in `src/data/locationPages.ts`. Each record provides its URL slug, title, description, heading, copy, service area, and call to action. The production build reads this data to generate static route HTML and structured data.

When adding, removing, or renaming a location route:

1. Update `src/data/locationPages.ts`.
2. Update `public/sitemap.xml` so its URLs and `<lastmod>` values match the published pages.
3. Run `npm run build` and check the generated route under `dist/`.
4. After deployment, submit the sitemap in Google Search Console.

## ☁️ Deployment

The production site is hosted on Vercel and uses the custom domain `www.snapitevents.in`. When the GitHub repository is connected to Vercel, pushes to the configured production branch trigger a deployment. Check the Vercel deployment status after pushing, then confirm the site and sitemap load on the custom domain.

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the Vercel project environment settings for the production and preview environments that need gallery data. Do not add secret values to this README or commit local `.env` files.

## 📬 Website

- **Website:** [snapitevents.in](https://www.snapitevents.in/)
- **Service area:** Udupi, Mangalore, Bangalore, Kerala, and Goa
