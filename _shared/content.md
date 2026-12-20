# Content: where each fact lives

The source of truth for facts about Hadinata is the owner's latest CV. The copy published on the site is `public/Hadinata_Jenta_Latest.pdf`; its filename stays fixed because links outside the site point at it.

## Fact → home

| Fact | Home |
|---|---|
| Name, headline, summary, hero numbers, portrait alt text | `src/data/db.json` → `hero.content` |
| Work history (only roles on the CV, bullets copied from it) | `src/data/db.json` → `experiences` |
| CV summary line and technical skills (Experience page) | `src/data/db.json` → `resume` |
| Projects and their detail pages | `src/data/db.json` → `projects` |
| Contact channels | `src/data/db.json` → `contactMethods`, `socialLinks` |
| Footer identity and numbers | `src/data/db.json` → `footer` |
| Job title, employer, city, skills, profile links for search engines | `index.html` → JSON-LD `Person` |
| Page titles and descriptions | the `usePageMeta()` call in each view |
| Portrait | `public/images/hadinata-jenta-{640,960}.webp`, `hadinata-jenta.jpg` (JSON-LD), `og-hadinata-jenta.jpg` (social card) |

The `Person` JSON-LD repeats facts that also sit in `db.json`, because it must be static HTML in `index.html`. That is the one deliberate second home: change both in the same commit.

## When the CV changes

1. Copy the new PDF over `public/Hadinata_Jenta_Latest.pdf`.
2. Update every row above that the change touches.
3. Run `npm run build` and `npm run check:seo`.

## Voice

Plain, factual English. Numbers only when the CV states them. One idea per paragraph. No "passionate", no "let's chat".
