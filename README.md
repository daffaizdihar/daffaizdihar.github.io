# Muhammad Daffa Izdihar — Personal Portfolio

Static editorial portfolio built with **Astro**, **Tailwind CSS v4**, and **TypeScript**, deployed to GitHub Pages via GitHub Actions.

## Architecture Overview
- **Framework & Styling:** Astro (`output: 'static'`) + Tailwind CSS v4 (`@tailwindcss/vite`) + strict TypeScript.
- **Content Layer:** Astro Content Collections (`src/content.config.ts`) with Zod validation enforcing explicit evidence tagging (`actual`, `projected`, `simulated`, `case-provided`, `mixed`), contribution attribution (`individual`, `collaborative`, `pm-led`), and optional disclosure notices for restricted visual artifacts.
- **Domain-Agnostic SEO:** `astro.config.mjs` is the single source of truth for `site` URL. Canonical links, OpenGraph tags, `sitemap-index.xml` (`@astrojs/sitemap`), and `robots.txt` (`src/pages/robots.txt.ts`) all derive dynamically from `Astro.site` so custom domain cutover requires only updating `site` and adding `public/CNAME`.
- **CI/CD:** `.github/workflows/deploy.yml` runs on pushes to `master` (and manual `workflow_dispatch`) using `withastro/action@v6` and `actions/deploy-pages@v4`.

## Local Development
Requires Node.js LTS (`>=22.23.4`, even major version) and `npm >=9.6.5`.

```bash
npm install         # Install dependencies
npm run dev         # Start local dev server at http://localhost:4321
npm run check       # Run Astro & TypeScript diagnostics
npm run build       # Build static output into ./dist
npm run preview     # Preview the production ./dist build locally
```

## Project Structure
```text
src/
├── components/     # Navbar, Footer, EvidenceBadge, MetricGrid, ProjectCard
├── content/work/   # Case study Markdown entries validated by Zod schema
├── data/           # Curated profile & skills ground truth (profile.ts)
├── layouts/        # BaseLayout & CaseStudyLayout
├── pages/          # Static routes (/, /work/, /work/[slug]/, /about/, /404, robots.txt)
├── styles/         # Global Tailwind v4 theme & editorial prose styles
└── content.config.ts
public/             # Static assets (favicon.svg, og-default.png)
```
