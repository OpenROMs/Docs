# OpenROM Docs

Official documentation for [OpenROM](https://github.com/M5Devs/OpenROM), built
with [Astro Starlight](https://starlight.astro.build/). This site replaces the
GitHub Wiki on `M5Devs/OpenROM`.

- Project website: <https://openrom.sourceforge.io/>
- Marketplace: <https://openrom-store.pages.dev/>
- Rendered docs: <https://openroms.github.io/Docs/>

## Local development

```bash
npm install
npm run dev       # http://localhost:4321/docs/
npm run build     # static output in dist/
npm run preview
npm run check:links
```

`check:links` walks `dist/` and fails on any internal link or asset that does not
resolve. It runs in CI before deployment.

## Structure

```text
src/content/docs/
├── index.mdx                  # splash landing page
├── getting-started/           # install, quick start, introduction
├── guides/                    # formats, patching, MAME, 1G1R, Dreamcast, …
├── cli/                       # openrom-core reference and scripting
├── ecosystem/                 # plugins, themes, marketplace
├── troubleshooting/           # FAQ, Defender, checksums, platforms
└── project/                   # Steam Deck, contributing, translations, licensing
```

Add a page by creating a `.md`/`.mdx` file in the right folder and adding it to
the `sidebar` array in `astro.config.mjs`. Internal links are written relative to
the page (for example `../patching/`) so they work under any `base`.

## Deployment

Two workflows are provided:

| Workflow | Target | Notes |
| --- | --- | --- |
| `.github/workflows/deploy-pages.yml` | GitHub Pages | Builds with `DOCS_SITE=https://openroms.github.io` and `DOCS_BASE=/Docs`, then publishes `dist/`. Enable **Settings → Pages → Source: GitHub Actions** once; until then the job builds, checks links and skips the deploy with a notice. |
| `.github/workflows/deploy-cloudflare.yml` | Cloudflare Pages | Builds at the domain root. Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; skipped when they are absent. |

Both run `npm ci`, `npm run build` and `npm run check:links`. The build fails on
a broken internal link, so a red check means a link needs fixing before the site
updates.

To serve from a different origin, set `DOCS_SITE` and `DOCS_BASE` at build time.
`DOCS_BASE` is the URL path prefix (`/Docs`) and must not be set for a root
deployment.

## Licensing

Documentation content is **CC-BY-SA-4.0**; site code is **MIT**. See
[`LICENSE`](./LICENSE).
