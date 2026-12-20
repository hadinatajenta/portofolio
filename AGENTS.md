# Portfolio (hadinata.me): entry file

Personal site of Hadinata Jenta. Vue 3 + vite-ssg, prerendered to static HTML, deployed on Vercel. This file only routes; the rules live in `_shared/`.

## Where things live

| Path | What it holds |
|---|---|
| `src/` | the site; its contract is [src/CONTEXT.md](src/CONTEXT.md) |
| `src/data/db.json` | all page content: hero, projects, experience, contact, footer |
| `public/` | files served as-is: images, the CV, favicons, robots.txt, the generated sitemap |
| `index.html` | site-wide head defaults and the Person JSON-LD |
| `_shared/` | factory, stable rules: [conventions](_shared/conventions.md), [design system](_shared/design-system.md), [SEO](_shared/seo.md), [content](_shared/content.md) |
| `_tools/` | scripts: `generate-sitemap.mjs` (postbuild), `check-seo.mjs`, `links.py` |
| `components.json` | shadcn-vue CLI settings (neutral base colour, JS, lucide) |

## Route by task

| If you are | Read first | Done when |
|---|---|---|
| changing UI, layout or styles | [design system](_shared/design-system.md), [src/CONTEXT.md](src/CONTEXT.md) | the one rule below |
| adding a page, route or component | [conventions](_shared/conventions.md), [SEO](_shared/seo.md) | the one rule below |
| editing copy, CV facts or projects | [content](_shared/content.md) | the one rule below |
| changing head tags, JSON-LD or the sitemap | [SEO](_shared/seo.md) | `npm run check:seo` passes |
| adding a dependency or shadcn component | [conventions](_shared/conventions.md#dependencies) | the owner said yes |
| editing these docs | this file | `python3 -I _tools/links.py --skip qa` passes |

## Commands

```
npm run dev         # Vite dev server
npm run build       # prerender every route to dist/, then write the sitemap
npm run preview     # serve dist/
npm run check:seo   # check dist/ against _shared/seo.md
```

## The one rule

A change is done when `npm run build` and `npm run check:seo` pass and the changed page has been looked at in light and dark at 360px and 1440px wide.

Root `CONTEXT.md` is left out on purpose: the site has one working folder (`src/`), so its contract is the only one.
