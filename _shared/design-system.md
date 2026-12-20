# Design system: black and white, shadcn defaults

What the site looks like and why. Tokens are defined once in `src/style.css`; this file says how to use them.

## Principles

- shadcn-vue's neutral palette, unchanged: the site is black and white in both themes.
- The one non-neutral colour is `destructive`, for form errors only. No green "available" dots, no amber or blue status colours: state is shown with fill (`bg-foreground` vs `bg-muted-foreground/50`), weight or words.
- Hierarchy comes from type size, weight and space, not from boxes and shadows.
- Motion confirms a change; it never decorates.

## Tokens

| Use | Class |
|---|---|
| page background, main text | `bg-background`, `text-foreground` |
| secondary text, labels, captions | `text-muted-foreground` (do not go lighter: it is the contrast floor) |
| cards, panels | `bg-card` + `border` |
| hover fill, selected menu item | `bg-muted` or `bg-accent` |
| primary action | `bg-primary text-primary-foreground` (use the `Button` default variant) |
| hairlines and dividers | `border`, `border-t`, `divide-border` |
| focus ring | `focus-visible:ring-3 focus-visible:ring-ring/50` |
| errors | `text-destructive`, `border-destructive` |

Dark mode is the `.dark` class on `<html>`, set before first paint by the inline script in `index.html` and afterwards by `src/composables/useTheme.js`. Components never branch on the theme.

## Type

Plus Jakarta Sans for everything (`font-sans`, set on `body`). `font-mono` only for code, URLs and email addresses.

| Role | Classes |
|---|---|
| Hero name (the page's only `h1`) | `text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight` |
| Section title | `text-3xl sm:text-4xl font-bold tracking-tight` |
| Lead / subtitle | `text-lg sm:text-xl font-medium text-foreground/80` |
| Body | `text-base leading-relaxed text-muted-foreground`, max ~62ch |
| Label | `text-xs font-semibold uppercase tracking-widest text-muted-foreground` |
| Numbers | add `tabular-nums` |

## Components

Use `src/components/ui/` first. `Button` variants: `default` for the one main action in a region, `outline` for the second, `ghost` for icon buttons and menu triggers (no border). Links styled as buttons use `<Button as-child>` around a `RouterLink` or `<a>`.

## Header and hero (owner's decisions, 2026-12-20)

- Header: no logo and no name. Desktop: nav (Home, Projects, Experience) on the left, "Let's talk" (to `/contact`) on the right. No bottom border.
- Mobile header: ghost hamburger on the left, "Let's talk" on the right, no theme button in the bar. The menu holds the nav links and the Appearance switch; no Contact item, because "Let's talk" already goes there.
- Desktop theme switch: the floating `ThemeToggle`, bottom right.
- Hero: the name as `h1`, subtitle, one paragraph, Download CV + View experience, three CV-backed numbers, and a plain portrait: no overlay, no badge, no location.

## Projects (owner's decisions, 2026-12-20)

- Lists, not cards: the Projects page and the home "Selected projects" both use `ProjectRow`: year and type on the left, title, one-line summary, stack as plain text joined with ` · `, then "Read case study" and any public link. The whole row is the link.
- No stack pills, no status pills, no filter bar or grid/table switch: eight projects read better as one list.
- A case study is one page, no tabs: header, the architecture diagram (click to enlarge), then label-left rows like the Experience page.
- Placeholder artifacts (descriptions with "placeholder" or "replace with") and docs without a URL are never shown.

## Motion

- Animate `transform` and `opacity` only, with `duration-100`/`150`/`200` and `ease-snappy`.
- The theme switch uses a View Transition circle reveal; it is skipped under `prefers-reduced-motion`.
- `prefers-reduced-motion: reduce` turns every animation off: in CSS (`src/style.css`) and in JS (`useTheme`).

## Images

- WebP in `public/images/`, with `width`, `height` and `srcset`; the hero portrait gets `fetchpriority="high"`.
- Alt text describes what is in the picture, not "photo".

## Avoid

- Drop shadows, gradients, glassmorphism, radius above `rounded-2xl`.
- Colour beyond the neutral tokens and `destructive`.
- Pulsing dots, animate-on-load, auto-playing media.
- Skill bars, tag clouds, logo walls, follower counts.
- The word "passionate".
