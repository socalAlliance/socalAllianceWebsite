# SoCal Alliance Robotics website

The website is a Next.js App Router project using React, TypeScript and
Tailwind CSS utilities, organized in the style of the ACM UCR portfolio
template. The existing Express backend continues to provide the Discord
newsletter and mirror attachments. The original SCA design and page-specific
CSS are retained rather than redesigned.

## Getting started

Use Node.js 22 LTS or a newer supported Node release (minimum 20.9).

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Next.js runs on port 3000; the development command
also starts Express on port 3001 and proxies `/api/*` and `/downloads/*` to it.
You can run `npm run dev:frontend` and `npm run dev:api` separately if you set
the backend port to 3001 and use the default development proxy.

For live announcements, keep your existing **private** root `.env`, or copy
`.env.example` to `.env` and set `DISCORD_BOT_TOKEN` and
`DISCORD_CHANNEL_ID`. Never commit either the actual `.env` or deployment keys.
Without valid Discord credentials, the site still renders, but the newsletter
shows its existing error message.

## Structure

```text
.github/workflows/       # CI, manual beta Pages deployment, existing diagnostics
.husky/                  # Pre-commit formatting and lint checks
.vscode/                 # Editor formatting conventions
public/
  images/                # All original images, including the new project cards
src/
  app/                   # Next.js routes and shared layout
    about/page.tsx
    ourteam/page.tsx
    projects/page.tsx
    support/page.tsx
    layout.tsx
    page.tsx
    globals.css
  components/
    about/               # Mission, branches, VEX, community
    home/                # Hero, newsletter, stats, partners
    ourteam/             # Team hero and services
    projects/            # Hero, project cards/grid, calendar
    support/             # Support sections and donation tiers
    Footer.tsx
    GradientDivider.tsx
    Navigation.tsx
  data/                  # Navigation, socials, sponsors, projects, roles, tiers
  lib/                   # Announcement types and rendering helpers
  styles/                # Original styles + per-route CSS entry points
scripts/dev.mjs          # Start Next.js and the API together
server.js                # Existing Express / Discord API and static file server
tests/                   # Static export and mocked backend checks
downloads/               # Runtime-mirrored attachments (ignored; keep existing data)
announcements.json       # Original sample data; live feed comes from the API
```

## Editing the site

- Pages are assembled in `src/app/<route>/page.tsx`.
- Add or edit a project in `src/data/projects.ts`. Put images in
  `public/images/` and reference them as `/images/filename.png`.
- Shared navigation and footer are in `src/components/`; their link data is
  in `src/data/navigation.ts` and `src/data/socials.ts`.
- The newsletter, mobile navigation, photo gallery, branches explorer, and
  partner ticker use React state/effects rather than inline HTML scripts.
- The original styles use broad global CSS selectors. Each route loads its
  own stylesheet entry in the original cascade order, and internal links
  perform full-page navigation to avoid styles from one page leaking into
  another. When intentionally refactoring styles later, CSS Modules and
  Next.js Link are good next steps.
- Tailwind utilities are available; Preflight is disabled deliberately to
  preserve the original appearance.

## Checks

```bash
npm run format
npm run check
npm run lint
npm run typecheck
npm run build
npm test
```

`npm test` requires the static export in `out/`; it checks each of the five
pages, assets, legacy URLs, backend contracts with mocked Discord responses,
and private-file exclusion. It does not require a real bot token. CI runs
these checks for pull requests and pushes to main.

## Hosting

### Express production / existing Linux server

```bash
npm ci
npm run build
npm start
```

Next.js exports to `out/`. Express serves only this directory and the
separate runtime `downloads/` directory; it does not serve the repository
root. Existing routes work at both `/about/` and `/about/index.html`, etc.
Keep the current environment variables, persistent downloads, nginx
configuration and service port. Update the production deployment process
to build **before** restarting the existing `socal-site` service. The
existing manual backend diagnostic workflow is retained. No server,
Cloudflare, DNS or GitHub settings were changed by this migration.

### GitHub Pages beta

The project is still intended to be served from the root of a domain
(`https://beta.socalalliance.org/` or `https://socalalliance.org/`), not the
GitHub project subpath. The static export preserves root-relative URLs.
Do not add a CNAME record to this source repository.

After reviewing the migration, select **GitHub Actions** as the Pages build
source and use the manual **Build and deploy beta Pages** workflow.
It builds and uploads `out/` only. By default the beta site uses
`https://socalalliance.org` for the announcement API and mirrored attachments,
while the Express-hosted site uses its own origin. Set the optional repository
variable `ANNOUNCEMENTS_API_BASE` to override the beta API origin, provided
the backend permits that Pages origin via its CORS configuration. Do not put
private environment variables in GitHub Pages or NEXT_PUBLIC-prefixed values.

The supplied archive contains source, not installed dependencies, generated
exports, private .env, deployment keys, or downloaded Discord attachments.
Keep the existing downloads directory on the deployment server.

## Migrating an existing checkout (Windows / Git Bash)

Work on a separate branch and keep the current live site backed up.

1. In the existing repo, check `git status`, pull the latest main branch,
   and create or switch to `nextjs-migration`.
2. Extract the migration archive into the repository root (where
   `package.json` and `server.js` belong). Do not overwrite the existing
   `.git`, private `.env`, deployment keys, or runtime `downloads/`.
3. Remove the now-replaced legacy HTML, original root `styles/` and
   `images/` directories only **after** confirming that `src/` and
   `public/images/` exist. The old files are not required by the Next.js
   frontend.
4. Run `npm ci`, then `npm run dev`. Inspect all pages and links, the
   mobile menu and newsletter; then run the checks above.
5. Review `git status` and the staged changes. Commit the conversion on
   the migration branch, push that branch, and open a pull request.
   Merge only after validating that the production build/deploy process
   and beta Pages source are ready for Next.js.

## Intentional migration decisions

- Next.js 16 with a current React version, not the template’s exact older
  dependency versions. The organization and tooling follow its conventions.
- Kept Express as a standalone backend to support both static Pages and the
  existing host, instead of moving Discord credentials or file mirroring
  into the browser.
- Preserved all visible original content; removed obsolete inline scripts for
  missing markup and the hidden triangle UI superseded by the branch explorer.
- Corrected the case of the support background image (`Flag.png`) for Linux
  and removed an unused placeholder image path. Shared analytics is loaded
  once instead of the duplicate home-page tag.
