# HKPHub

Personal hub for **Harshith Pathipaka** — a student developer building useful apps for student life.

HKPHub is a single place for a curated project showcase, live GitHub stats, current app ideas, and a short profile. The original repository analytics tool is still available as **Repo Lab** at `/#lab`.

## What's inside

- **Portfolio home** — hero, profile, live project grid, app roadmap, about, skills, and contact.
- **Curated GitHub projects** — edit `src/siteData.js`; stars, forks, language, and last push come from GitHub's API.
- **Apps in motion** — a simple status list for live, in-progress, and concept apps.
- **Repo Lab** — search GitHub repositories, compare up to three, and inspect commit/issue analytics.
- **Launch details** — responsive layout, local fonts, SEO metadata, Open Graph image, favicon, manifest, robots.txt, sitemap, security headers, and a no-JavaScript fallback.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite frontend proxies `/api` requests to the local Express server on port `3001`.

Optional: add a `.env` file to raise GitHub API limits. The token is only read server-side and is never sent to the browser.

```env
GITHUB_TOKEN=your_github_token
```

## Build

```bash
npm run build
npm run preview
```

## Add or edit a project

Open `src/siteData.js`.

1. Add an object to `projects`.
2. Set `repo` and `fullName` to a public GitHub repository.
3. Set `liveUrl` if the app is deployed; leave it empty if not.
4. Pick a category from `projectFilters` and an accent from `blue`, `lime`, `violet`, `amber`, or `rose`.
5. Commit and push — Vercel redeploys automatically.

## Project structure

```text
api/                  Vercel serverless functions
  projects.js         Curated project stats endpoint
  search.js           GitHub repository search
  status.js           Token configuration status
  repos/...           Repository analytics
server/
  api.js              Shared handlers and GitHub request helpers
  index.js            Local Express API + preview server
src/
  App.jsx             Hub / Repo Lab view switch
  Hub.jsx             Personal hub UI
  Explorer.jsx        Repo Lab (search, compare, analytics)
  siteData.js         Profile, projects, apps, skills, principles
  github.js           Frontend API client
  analytics.js        Repository analytics helpers
  Charts.jsx          Lazy-loaded charts
public/               Favicon, OG image, manifest, robots.txt, sitemap
```

## Deploy

The Vercel project `github-repo-dashboard` is linked to `harshithpathipaka-edu/DAV-Project-`.

- Push to `main` → production deployment
- Push another branch → preview deployment
- Optional Vercel environment variable: `GITHUB_TOKEN` (improves GitHub API rate limits)

Live URL: <https://github-repo-dashboard-rho.vercel.app>
