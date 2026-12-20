# Conventions: how the code is written

Stable rules for every change under `src/`. Where a file goes is in [src/CONTEXT.md](../src/CONTEXT.md); what it looks like is in [design-system.md](design-system.md).

## Stack

| Layer | Choice |
|---|---|
| Framework | Vue 3, Composition API, `<script setup>`, plain JavaScript |
| Build | Vite 7 + vite-ssg: every route is prerendered to static HTML |
| Router | Vue Router 4 (`src/router/index.js`) |
| Styling | Tailwind CSS 4, no config file: tokens live in `src/style.css` |
| Components | shadcn-vue (reka-ui) in `src/components/ui/` |
| Icons | `@lucide/vue` |
| Head tags | `@unhead/vue`, always through `usePageMeta()` |
| Font | Plus Jakarta Sans, self-hosted via `@fontsource-variable/plus-jakarta-sans` |
| Content | `src/data/db.json`, read through `src/data/localDb.js` |
| State | none: shared state lives in module-level refs inside composables |
| Deploy | Vercel (`vercel.json`: clean URLs, no trailing slash, apex domain) |

## Dependencies

Ask the owner before adding any package. In particular: no second component library, no second icon set, no animation library, no CSS-in-JS. Adding a shadcn-vue component with the CLI counts as a dependency change: ask, then run `npx shadcn-vue@latest add <name>`.

## Components

- Multi-word PascalCase names: `SiteHeader`, not `Header`. Page sections end in `Section`; site chrome starts with `Site`.
- Block order in a `.vue` file: `<script setup>`, then `<template>`, then `<style scoped>` only for what Tailwind cannot express (keyframes, `:has()`).
- Inside `<script setup>`: imports, props, emits, composables, refs and computed, lifecycle hooks, functions.
- `defineProps` with types and defaults; boolean props default to `false`.
- Prefer a slot over passing a prop through two levels.
- Semantic HTML: `header`, `nav`, `main`, `section` with `aria-labelledby`, `dl` for label/value pairs.

## Composables and data

- One `use*Data` composable per view for its main content; it is the only code that knows the `db.json` shape.
- Composables are pure: no DOM access, no routing, no writes to other composables' state. `useTheme` is the one exception, and it guards every `window`/`document` use for SSG.
- Components receive plain values; do not reshape data in a view.
- Never fetch or compute data in a template.

## Styling

- Colours only through tokens: `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, `text-destructive`. No hex, no `bg-[#…]`, no `bg-[var(--…)]`, no Tailwind palette colours (`emerald-500`).
- No inline `style=""` except dynamic transforms. No `@apply` in components. No `!important`.
- Class order: layout, spacing, sizing, typography, colour, effects, motion, state variants.

## Never

- `console.log` in committed code.
- Committing `dist/` or hand-editing `public/sitemap.xml` (the postbuild script writes it).
- A folder for a single component, or an empty folder.
- `watch` where a `computed` will do.
