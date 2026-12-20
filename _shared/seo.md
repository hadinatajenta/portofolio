# SEO: rules for head tags, structured data and crawling

`npm run check:seo` (`_tools/check-seo.mjs`) checks most of this against `dist/` after a build.

## Head tags

- Site-wide defaults are in `index.html`. Every view overrides them with `usePageMeta({ title, description, path })` from `src/composables/usePageMeta.js`, which writes the title, description, Open Graph, Twitter card and canonical together. Unhead keeps one tag per key.
- Title: `<Page> — Hadinata Jenta`, under 65 characters. Home: `Hadinata Jenta — Backend Engineer (Go, PHP/Laravel)`.
- Description: one factual sentence from the CV, under 170 characters.
- Canonical: `https://hadinata.me` + the route path, no trailing slash (matches `vercel.json`).
- Error pages and unknown project ids pass `noindex: true`: robots `noindex, nofollow` and no canonical.

## Headings and content

- Exactly one `h1` per page. On the home page it is the full name, for searches on the name.
- Text the crawler should read is rendered in the prerendered HTML, not only after a click.

## Structured data

| Where | Type |
|---|---|
| `index.html` (every page) | `WebSite` + `Person` (`@id` `https://hadinata.me/#person`) |
| home view | `ProfilePage` pointing at the Person |
| project detail view | `CreativeWork`, author is the Person |

The Person's facts (job title, employer, city, skills, profiles) must match [content.md](content.md).

## Images

- Social card: `public/images/og-hadinata-jenta.jpg`, 1200×630, set as the default `og:image` and `twitter:image`.
- Every `img` has alt text, width and height.

## Crawling

- `public/robots.txt` allows everything and names the sitemap.
- `public/sitemap.xml` is written at postbuild by `_tools/generate-sitemap.mjs` from its `staticRoutes` plus every project in `db.json`. A new static route goes into `staticRoutes`.
- vite-ssg prerenders every route; `includedRoutes` in `src/main.js` expands `/projects/:id`.
- Google Search Console verification: the meta tag in `index.html` and `public/google8e3fea39096ef402.html`.
