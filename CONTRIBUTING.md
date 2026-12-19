# Contributing to Boundless Builders

Thanks for contributing. This app is the public showcase for the builders,
projects, and teams on Boundless. It is **display-only**: it presents data that
is created and managed in the main Boundless app.

The single most important thing to understand before you write any UI:

> **This app must look and behave like a native part of Boundless.**
> We do not invent new visual design here. We follow the shared design system
> and reuse the shared components. When something is missing, we port it from
> [boundless-platform](https://boundlessfi.xyz) rather than making up our own.

Please read this whole guide before your first pull request.

## Table of contents

- [Golden rules](#golden-rules)
- [Local setup](#local-setup)
- [Follow the design system](#follow-the-design-system)
- [Reuse components before building new ones](#reuse-components-before-building-new-ones)
- [Component inventory](#component-inventory)
- [Patterns and conventions](#patterns-and-conventions)
- [Code style](#code-style)
- [Branches, commits, and PRs](#branches-commits-and-prs)
- [Pull request checklist](#pull-request-checklist)
- [SEO checklist for new pages](#seo-checklist-for-new-pages)

## Golden rules

1. **Follow the design system.** Read [design.md](./design.md) and use the
   tokens and primitives it documents. No hard-coded colors, fonts, or spacing
   when a token exists.
2. **Reuse before you build.** Check [`components/`](./components) first. If a
   button, card, dialog, or section already exists, use it. Do not hand-roll a
   second version.
3. **Keep it display-only.** This app reads and renders data. Creating, editing,
   and uploading belong in the main Boundless app. Do not add creation forms or
   write flows here.
4. **When in doubt, copy from boundless-platform.** It is the source of truth for
   look, feel, and component behavior.
5. **House style: no em dashes** in code, comments, or copy. Use periods, commas,
   or rewrite.

## Local setup

Requires Node `>=20.19`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page hot-reloads as you
edit.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build (also runs the TypeScript check) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript |
| `npm run test` | Run unit tests (single run) |
| `npm run test:watch` | Run unit tests in watch mode |

## Follow the design system

The full reference is **[design.md](./design.md)**. The essentials:

- **Colors.** Use the token utilities: `bg-primary-500`, `text-muted-foreground`,
  `border-border`, `bg-card`, and the semantic tokens. Do not paste raw hex when
  a token exists. The brand teal is `primary-500` (`#2eedaa`).
- **Typography.** Headings use `font-heading` and the `text-h1`..`text-h6` /
  `text-display-*` scale. Body uses the default sans (`text-body`, `text-body-sm`).
  Do not set arbitrary font sizes.
- **Theme.** The app is dark by default. Style with semantic tokens so both
  themes work. Do not assume a light background.
- **Spacing and radius.** Use the Tailwind scale and the shared radii
  (`rounded-lg`, `rounded-xl`, `rounded-pill`). Page content caps at
  `max-w-page` (1440px).
- **Icons.** Prefer the design-system icon library in
  [`components/icons`](./components/icons) (Linear and Bold styles). Use
  `lucide-react` only where a library icon does not exist.

Avoid arbitrary Tailwind values (`w-[137px]`, `text-[#123456]`) unless you are
matching an exact spec that has no token. If you find yourself reaching for one
often, that is a sign a token or component is missing. Raise it.

## Reuse components before building new ones

Check the [component inventory](#component-inventory) before you build new UI.

1. Check [`components/ui`](./components/ui) for controls such as buttons,
   dialogs, and radio groups.
2. Check [`components/cards`](./components/cards) for builder and project cards.
3. Check [`components/marketing`](./components/marketing) for reusable sections
   and [`components/layout`](./components/layout) for the header and footer.
4. If a component is missing, try porting it from boundless-platform. Keep its
   styles and pass data through props where possible.

Customize primitives with their props and `className`. For example, `Button`
supports `intent`, `appearance`, `size`, and `shape`.

```tsx
import { Button } from '@/components/ui/button';

export function ButtonExamples() {
  return (
    <>
      <Button>Primary</Button>
      <Button intent='secondary' appearance='outline' size='small'>
        Secondary
      </Button>
      <Button intent='destructive'>Delete</Button>
    </>
  );
}
```

## Component inventory

### [`components/ui`](./components/ui)

- [`avatar.tsx`](./components/ui/avatar.tsx)
- [`button.tsx`](./components/ui/button.tsx)
- [`checkbox.tsx`](./components/ui/checkbox.tsx)
- [`count-up.tsx`](./components/ui/count-up.tsx)
- [`dialog.tsx`](./components/ui/dialog.tsx)
- [`dropdown-menu.tsx`](./components/ui/dropdown-menu.tsx)
- [`pagination.tsx`](./components/ui/pagination.tsx)
- [`radio-group.tsx`](./components/ui/radio-group.tsx)
- [`skeleton.tsx`](./components/ui/skeleton.tsx)
- [`stats-bar.tsx`](./components/ui/stats-bar.tsx)

### [`components/cards`](./components/cards)

- [`builder-card.tsx`](./components/cards/builder-card.tsx)
- [`builder-card-skeleton.tsx`](./components/cards/builder-card-skeleton.tsx)
- [`opportunity-card.tsx`](./components/cards/opportunity-card.tsx)
- [`opportunity-card-skeleton.tsx`](./components/cards/opportunity-card-skeleton.tsx)
- [`types.ts`](./components/cards/types.ts) defines the card data types.

### [`components/layout`](./components/layout)

- [`boundless-logo.tsx`](./components/layout/boundless-logo.tsx)
- [`brand-icons.tsx`](./components/layout/brand-icons.tsx)
- [`footer-glow.tsx`](./components/layout/footer-glow.tsx)
- [`pill-button.tsx`](./components/layout/pill-button.tsx)
- [`site-footer.tsx`](./components/layout/site-footer.tsx)
- [`site-header.tsx`](./components/layout/site-header.tsx)

### [`components/marketing`](./components/marketing)

- [`cta-band.tsx`](./components/marketing/cta-band.tsx)
- [`feature-list-section.tsx`](./components/marketing/feature-list-section.tsx)
- [`hero-background.tsx`](./components/marketing/hero-background.tsx)
- [`hero-section.tsx`](./components/marketing/hero-section.tsx)
- [`marketing-button.tsx`](./components/marketing/marketing-button.tsx)
- [`partner-logos.tsx`](./components/marketing/partner-logos.tsx)
- [`reveal.tsx`](./components/marketing/reveal.tsx)
- [`section.tsx`](./components/marketing/section.tsx)

### [`components/about`](./components/about)

- [`about-hero.tsx`](./components/about/about-hero.tsx)
- [`what-youll-find.tsx`](./components/about/what-youll-find.tsx)
- [`why-we-built-this.tsx`](./components/about/why-we-built-this.tsx)

### [`components/discover`](./components/discover)

- [`active-filter-summary.tsx`](./components/discover/active-filter-summary.tsx)
- [`builders-grid.tsx`](./components/discover/builders-grid.tsx)
- [`builders-sort-select.tsx`](./components/discover/builders-sort-select.tsx)
- [`builders-view.tsx`](./components/discover/builders-view.tsx)
- [`discover-toolbar.tsx`](./components/discover/discover-toolbar.tsx)
- [`filter-rail.tsx`](./components/discover/filter-rail.tsx)
- [`filter-sheet.tsx`](./components/discover/filter-sheet.tsx)
- [`how-to-get-listed-dialog.tsx`](./components/discover/how-to-get-listed-dialog.tsx)
- [`stats-banner.tsx`](./components/discover/stats-banner.tsx)

See [`use-builders.ts`](./components/discover/use-builders.ts) for queries and
filters, and [`to-builder-directory-card.ts`](./components/discover/to-builder-directory-card.ts)
for card data.

### [`components/landing`](./components/landing)

- [`featured-projects.tsx`](./components/landing/featured-projects.tsx)
- [`stats-strip.tsx`](./components/landing/stats-strip.tsx)
- [`top-builders.tsx`](./components/landing/top-builders.tsx)
- [`want-to-build.tsx`](./components/landing/want-to-build.tsx)

Import these sections from [`components/landing/index.ts`](./components/landing/index.ts).
See [`landing-queries.ts`](./components/landing/landing-queries.ts) for queries,
and [`to-builder-card.ts`](./components/landing/to-builder-card.ts) and
[`to-project-card.ts`](./components/landing/to-project-card.ts) for card data.

### [`components/seo`](./components/seo)

- [`json-ld.tsx`](./components/seo/json-ld.tsx) renders structured data.

### [`components/icons`](./components/icons)

The icons come in Linear and Bold styles. They use `currentColor`, and you can
size them with Tailwind. See the [icon guide](./components/icons/README.md).

```tsx
import { BellIcon } from '@/components/icons';

export function NotificationIcon() {
  return <BellIcon className='size-5 text-foreground/80' aria-hidden />;
}
```

## Patterns and conventions

- **Imports.** Use the `@/` path alias (`@/components/ui/button`, `@/lib/utils`).
- **`cn()`.** Merge class names with `cn` from [`lib/utils`](./lib/utils.ts). It
  resolves Tailwind conflicts (last wins).
- **Variants.** Build component variants with `class-variance-authority` (cva),
  following the pattern in `components/ui/button.tsx`.
- **Server vs client.** Components are server components by default. Add
  `'use client'` only when you need state, effects, or browser APIs.
- **Routes stay thin.** Files in [`app/`](./app) compose components. Keep logic
  in components and helpers, not in route files.
- **Display-only data.** This app renders data shaped elsewhere. Card and view
  components should take plain props (view models), not fetch or transform API
  data themselves.
- **API types come from the snapshot.** Type every API call with the generated
  DTOs through `Schemas` in [`lib/api/types.ts`](./lib/api/types.ts), for
  example `apiFetch<Schemas['PublicProjectListDto']>('/projects/featured')`. Do not
  hand-write an interface that mirrors an API response. The types are generated
  from [`openapi.snapshot.json`](./openapi.snapshot.json), which holds only the
  public routes this app calls. Maintainers update it when the API changes; if
  you need a field or route that is not there, say so in your issue or PR.

## Code style

ESLint owns linting; run `npm run lint`. The house conventions:

- Single quotes, semicolons, 2-space indentation.
- JSX attributes use single quotes.
- **No em dashes** in code, comments, or copy.
- Write user-facing copy and comments in short, plain English. Many readers are
  not native speakers.

## Branches, commits, and PRs

- **Branch** off `main` with a descriptive name, for example
  `feat/builders-grid` or `fix/footer-blend`.
- **Commits** follow [Conventional Commits](https://www.conventionalcommits.org):
  `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `style`. Example:
  `feat(cards): add team card variant`.
- **One focused change per PR.** Keep it reviewable.
- **Screenshots.** Any PR that changes UI must include a screenshot (and a short
  clip for animation or interaction). Reviewers need to see the result.

## Pull request checklist

Before you open a PR, confirm:

- [ ] I reused existing components and tokens where possible.
- [ ] New UI follows [design.md](./design.md) (no stray hex, arbitrary sizes, or
      off-system spacing).
- [ ] The change is display-only (no creation or upload flows).
- [ ] `npm run lint` passes.
- [ ] `npx tsc --noEmit` passes.
- [ ] `npm run test` passes.
- [ ] `npm run build` passes (this also type-checks).
- [ ] I attached a screenshot for any visual change.
- [ ] No em dashes in code, comments, or copy.

## SEO checklist for new pages

Every new route must satisfy all of the following before merging. The goal is
to keep SEO consistent and prevent regressions as the app grows.

Refer to the [generate-metadata docs](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
and the [metadata file conventions](https://nextjs.org/docs/app/api-reference/file-conventions/metadata)
for the API details. Check them against the Next.js version installed in this
project (`next` in `package.json`).

- [ ] The route file exports a `metadata` object (or a `generateMetadata`
      function) built with `buildPageMetadata` from `lib/seo/metadata.ts`.
      Do not hand-write `<meta>` or `<link>` tags.
- [ ] The new route is added to `lib/seo/routes.ts` so the sitemap picks it up.
- [ ] If the page has a distinct topic (not just a sub-list of an existing
      page), add an `opengraph-image.tsx` in the route folder using the shared
      OG image template.
- [ ] If a structured-data schema type applies (e.g. `WebPage`, `ProfilePage`,
      `ItemList`), add the corresponding JSON-LD in the route file.
- [ ] Run `npm run build`, then `npm run seo:check`, and confirm it exits with
      code 0. The script starts the production server, fetches `/`, `/about`,
      and `/builders`, and checks that `og:image`, `twitter:card`,
      `link rel="canonical"`, and `description` are all present. It also
      checks that `/robots.txt` and `/sitemap.xml` return 200. If port 3000
      is busy, set `SEO_CHECK_PORT` to a free port.

Thanks again for helping make Boundless Builders great.
