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
│   └── *.njk                  # pagination-driven indexes (blog, docs)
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

- **WIP**

## License

[MIT](https://choosealicense.com/licenses/mit/) © Ben Michaud
