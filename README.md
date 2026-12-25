# Andrea Rausa · research portfolio

Source of https://rois1995.github.io, built with Astro.

## Stack

- Astro static-site generation (no runtime server, no CMS, no analytics).
- Reusable layouts/components; typed content data under `src/data/`.
- Responsive navigation, keyboard focus states, semantic HTML.
- Searchable/filterable publication list.
- Research project pages written as short stories (`story` blocks in `src/data/research.ts`) with published figures and an interactive sketch each.
- Compatibility redirects for former public URLs.

## Local development

Requires Node.js 20+.

```sh
npm install
npm run dev
npm run build
```

The output is `dist/`. Use `npm ci` for a reproducible install.

## Privacy and publication rules

Only completed, publicly documented research is included. Do not add unpublished results, draft manuscripts, quantitative claims, or unverified figures without explicit approval. The interactive sketches are simplified models, **not numerical results**, and their captions must say so.

The former `Assets/CV.pdf` is outdated and is deliberately not linked as a current CV; use the `about/` page or request the current CV until a reviewed PDF is installed.

## Deployment

Every push to `main` builds and publishes the site through `.github/workflows/deploy-pages.yml`. Work on a separate branch and open a pull request: the site is built as a check, but not deployed.

## Suggested follow-up content

- DOI auditing for publications without DOI metadata.
- A reviewed and current PDF CV.
