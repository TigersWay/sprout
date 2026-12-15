# sprout    ![GitHub tag (latest by date)](https://img.shields.io/github/v/tag/tigersway/sprout?style=flat-square) ![GitHub last commit](https://img.shields.io/github/last-commit/tigersway/sprout?style=flat-square) ![GitHub issues](https://img.shields.io/github/issues/tigersway/sprout?style=flat-square)

**Sprout** is an [Eleventy](https://www.11ty.dev/) starter project shipped with dummy content: a mock IoT / smart-home application ("Sprout" — the little app that waters, monitors and gently nags your plants 🌱), fully translated in **English, Spanish and French**.

👉 Live demo: [sprout.tigersway.dev](https://sprout.tigersway.dev/en/)

## Features

- **Eleventy v4** (alpha) with **WebC** components, layouts and templates
- **Tailwind CSS v4** compiled on the fly through a custom asset pipeline
- **i18n** by folder convention (`sites/en`, `sites/es`, `sites/fr`), language collections, per-language blog & docs, browser-based language redirect on `/`
- **Custom asset pipeline** ([`11ty/plugins/asset-pipeline.js`](11ty/plugins/asset-pipeline.js)): esbuild bundling of JS + CSS, Tailwind via PostCSS inside esbuild, unused CSS custom-property pruning, content-hashed filenames in production, and a global `assets` data object to inject the hashed URLs in templates
- **Font preloading done right**: hashed woff2 URLs from Fontsource variable fonts (Fraunces, Inter, IBM Plex Mono) resolved at build time via the `assets` global — zero CLS, no hardcoded hashes
- **HTML minification** and empty-bundle stripping in production ([`11ty/plugins/html-minify.js`](11ty/plugins/html-minify.js))
- **Custom 404 pages**, one per language (`/en/404.html`, …) plus a root `/404.html`: with `not_found_handling: "404-page"`, Cloudflare serves the nearest `404.html` up the URL path ([`sites/404.njk`](sites/404.njk), strings in [`sites/_data/notFound.js`](sites/_data/notFound.js))
- **`sitemap.xml`** with `hreflang` alternates (and `x-default`) generated from the `sitemap` collection in `eleventy.config.js`; translations are matched by path. `robots.txt` points to it
- **RSS 2.0 feed per language** (`/en/blog/rss.xml`, `/es/…`, `/fr/…`) with full content and absolute URLs, advertised in `<head>` for feed readers
- Static hosting on **Cloudflare Workers** (static assets) with long-lived caching headers

## Main dependencies

- ![@11ty/eleventy](https://img.shields.io/github/package-json/dependency-version/tigersway/sprout/dev/@11ty/eleventy) — static site generator
- ![@tailwindcss/postcss](https://img.shields.io/github/package-json/dependency-version/tigersway/sprout/dev/@tailwindcss/postcss) — styling
- ![@11ty/eleventy-plugin-webc](https://img.shields.io/github/package-json/dependency-version/tigersway/sprout/dev/@11ty/eleventy-plugin-webc) — WebC components
- ![esbuild](https://img.shields.io/github/package-json/dependency-version/tigersway/sprout/dev/esbuild) — JS/CSS bundling & minification

## Project structure

```txt
├── 11ty/                    # Build tooling (reusable across projects)
│   ├── plugins/
│   │   ├── asset-pipeline.js  # esbuild + Tailwind + hashed assets
│   │   ├── html-minify.js     # HTML minify + empty-bundle strip
│   │   └── yaml.js            # YAML data extension
│   ├── filters/               # Nunjucks filters (dates, …)
│   └── webc/                  # Generic WebC components
├── sites/                   # Site content (input dir)
│   ├── _data/                 # languages, site meta
│   ├── _theme/                # layouts (webc/njk), styles, scripts, static files
│   ├── en/ es/ fr/            # localized content: homepages, blog, docs
│   └── *.njk                  # pagination-driven indexes (blog, docs), 404, rss, sitemap, robots
├── eleventy.config.js
└── wrangler.jsonc           # Cloudflare Workers (static assets) config
```

## Getting started

Requirements: **Node ≥ 24** and **[Bun](https://bun.sh)**.

```bash
bun install
bun run start          # dev server (no hashing, watch mode)
bun run build          # production build into public/ (hashed, minified)
bun run local:preview  # serve installed gobally
bun run cf:deploy      # build + wrangler deploy to Cloudflare Workers
```

## CHANGELOG

- **1.0.0** 2026-12-15 _First Official Release_

## License

[MIT](https://choosealicense.com/licenses/mit/) © Ben Michaud
