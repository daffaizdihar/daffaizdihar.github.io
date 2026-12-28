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

## Domain Cutover Runbook (Custom Domain: `<custom-domain>`)

When ready to cut over from `daffaizdihar.github.io` to `<custom-domain>`:

1. **Configure DNS records at the domain registrar:**
   - `A` records for `@` (apex):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Optional `AAAA` records for `@`:
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - `CNAME` record for `www`: `daffaizdihar.github.io.`
2. **Apply the 2-file repository cutover:**
   - Create `public/CNAME` containing exactly:
     ```text
     <custom-domain>
     ```
   - Update `site` in `astro.config.mjs`:
     ```js
     site: 'https://<custom-domain>',
     ```
3. **Rebuild and verify automatic propagation:**
   - Run `npm run check && npm run build`.
   - Confirm `dist/robots.txt`, `dist/sitemap-index.xml`, `dist/sitemap-0.xml`, `<link rel="canonical">`, `og:url`, `og:image`, and `Person` JSON-LD `url` automatically resolve to `https://<custom-domain>` with zero component edits.
   - `public/og-default.png` contains no printed domain URL, so no image regeneration is required.
4. **Deploy & enforce HTTPS:**
   - Push changes to `master` to trigger `.github/workflows/deploy.yml`.
   - In GitHub **Settings → Pages**, wait for the DNS check to turn green and enable **Enforce HTTPS**.
