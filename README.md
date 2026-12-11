# Pramod Kumar, Ph.D. — industry ePortfolio

Astro static site, deployed to GitHub Pages by GitHub Actions.

## Edit content
All text lives in `src/data/profile.ts` (profile, research areas, projects,
publications, capability tiers, experience, honors). Pages in `src/pages/`
only lay that content out. Fill in `linkedin` (and `phone` if wanted) there.

## Run locally
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # output in dist/

## Deploy
1. Push this folder to a GitHub repository (branch `main`).
2. In the repository: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the site.
   The workflow sets the correct base path automatically, for both
   `username.github.io` and `username.github.io/<repo>/`.

`scripts/build-preview.sh` builds a flat, relative-link copy in `dist-preview/`
that can be opened straight from disk.
