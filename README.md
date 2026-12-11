# Personal site

Astro static site for Magnus Lanoil, deployed to GitHub Pages at https://m-lanoil.github.io.

## Pages

- `/` (`src/pages/index.astro`): **About**. A short bio, what I've worked on, then a "See more" section pointing visitors to the other two tabs.
- `/resume/` (`src/pages/resume.astro`): the **one-page resume**. It shows only the bullets marked `onResume: true` in `resume.ts`. Its print styles fit a single Letter page, so **Print / Save as PDF** produces a clean PDF.
- `/projects/` (`src/pages/projects.astro`): **Projects**. The pinned GitHub repos. Experience lives only on the resume.

## Content

- `src/data/resume.ts`: profile, resume skills and projects, experience, education. It is copied from the approved LinkedIn text in `../repo-resume-linkedin/linkedin_profile.md`, which already respects the disclosure limits in that repo's `decisions.md`. When the profile changes, update this file to match. Don't paste master-resume bullets in directly.
- `src/data/projects.json`: the GitHub pinned repos. `npm run build` regenerates it with `scripts/fetch-pinned.mjs`, using `GITHUB_TOKEN` or `gh auth token`. If no token is available or the fetch fails, it keeps the committed copy.
- `public/headshot.jpg`: the portrait.
- `public/og.png`: the 1200×627 link-preview card that LinkedIn, Slack and others show. Its source is `scripts/og-card.html`, and the command to regenerate it is in that file. If you change the hook, regenerate the card, then use LinkedIn's Post Inspector to refresh LinkedIn's cached copy.

## Commands

```
npm install
npm run dev       # http://localhost:4321
npm run pinned    # refresh projects.json only
npm run build     # fetch pinned repos, then build to dist/
npm run preview
```

## Deploy

`.github/workflows/deploy.yml` builds with `withastro/action` and deploys with `actions/deploy-pages`. It runs on every push to `main`, on manual dispatch, and weekly so changes to pinned repos show up.

One-time setup:

1. Create the public repo `m-lanoil/m-lanoil.github.io` and push this folder to `main`.
2. In the repo, go to Settings → Pages → Build and deployment → Source and choose **GitHub Actions**.

Reference: https://docs.github.com/en/pages
