# WB Refrigeration website

Six-page site: TanStack Start, React, TypeScript and Tailwind CSS. Built from the Codex plan of 14 Dec 2026.

| Page | Path |
|---|---|
| Home | `/` |
| Cold Rooms & Warehouses | `/cold-rooms` (sections `#warehouses`, `#panels-and-doors`) |
| Refrigeration Systems | `/refrigeration-systems` (section `#brands`) |
| Projects | `/projects` (each project has its own `#id`) |
| About WB | `/about` |
| Contact | `/contact?service=cold-room|system|warehouse|unsure&project=<project id>` |

## Running it

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev      # local preview
npm run build    # production build into .output/
npm run start    # serve the production build (reads PORT / HOST)
npm run test     # run the test suite
```

## Local preview on Windows

Double-click `start-preview.cmd`: it installs dependencies the first time, builds, and serves the site at http://localhost:4341/ (close the window to stop it).

## Preview vs launch

`PREVIEW = true` in `src/components/home/site.ts` shows the preview banner and the sample brand row, and the form only says "Preview only. No enquiry was sent." Before launch: set `PREVIEW = false`, remove `noindex, nofollow` in `src/routes/__root.tsx`, replace or drop the sample brands, and set `WEB3FORMS_KEY` (or leave it empty for the WhatsApp/email hand-off).

## Hosting on GitHub Pages (current preview)

Every push to `main` runs `.github/workflows/pages.yml`: it builds with `PAGES_BASE=/<repo>/`, then
`scripts/export-static.mjs` prerenders every page into `dist/` (with `404.html` and redirect pages for the
old wongbros.com `.html` addresses) and publishes it. Image paths go through `asset()` in `src/lib/base.ts`
so they work under the sub-path. To try the static export locally (Git Bash):

```sh
PAGES_BASE=/wong-brothers/ npm run build && PAGES_BASE=/wong-brothers/ node scripts/export-static.mjs
```

## Hosting (Hostinger Node.js app)

- Node.js version: 22.x (or newer)
- Build command: `npm run build`
- Start command: `npm run start`
- No environment variables are required.
- `package-lock.json` pins the tested versions; `.npmrc` sets `legacy-peer-deps`.

## Where to change things

- Contact details, live domain (`SITE_URL`), preview switch and form delivery: `src/components/home/site.ts`.
- Projects, services, panel and door specs, sample brands: `src/components/site/content.ts`.
- Page layouts: `src/routes/`; shared header, footer and blocks: `src/components/site/`; images: `public/images/`.

## Quote form

With `PREVIEW` off and `WEB3FORMS_KEY` empty, a valid enquiry is handed to WhatsApp or email with every field filled in; the visitor presses Send there. Paste a Web3Forms access key (registered to the inbox that should receive enquiries) and the form sends directly, falling back to WhatsApp/email if sending fails.

---

# Wong Brothers Client

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://wong-brothers-client.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/da856bdd-24ea-49dd-8976-440eaa322480).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
