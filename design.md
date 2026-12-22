# Boundless Builders Design System

This document is the single source of truth for how this app should look and feel.
It is extracted directly from the **boundless-platform** frontend (the main
`boundlessfi.xyz` app). Anyone building UI in this repo must follow it so the
Builders sub-app is visually indistinguishable from the main platform.

Values here are lifted from the Boundless Figma library ("Boundless UX/UI
Design"). Do not invent new colors, fonts, spacing, or component shapes. If you
need something that is not here, copy it from boundless-platform first.

> **House rule:** No em dashes in code, comments, or copy. Use periods, commas,
> or rewrite the sentence.

---

## 1. Tech stack and foundations

| Concern | Choice |
| --- | --- |
| Framework | Next.js (App Router, React Server Components) |
| Styling | Tailwind CSS **v4** with CSS-first `@theme` tokens (no `tailwind.config.js`) |
| Component library | **shadcn/ui**, style `new-york`, base color `neutral`, CSS variables on |
| Icons | [Boundless icons](./components/icons) and `lucide-react` |
| Class merging | `cn()` from `@/lib/utils` (clsx + tailwind-merge) |
| Variants | `class-variance-authority` (cva) |
| Default theme | **dark** (the app boots in dark mode; light is a derived counterpart) |

See [`app/globals.css`](./app/globals.css) for the Tailwind theme.

---

## 2. Color system

The palette is the heart of the brand: a **cool charcoal neutral** with a
**bright teal primary** (`#2eedaa`) and deep green-black surfaces. Every scale
runs `50..900` (10 steps, no 75) and backs the Tailwind utilities
(`bg-primary-500`, `text-error-400`, `border-neutral-700`, and so on).

### 2.1 Neutral (cool charcoal)

| Token | Hex |
| --- | --- |
| `neutral-50` | `#f3f7f6` |
| `neutral-100` | `#dde7e5` |
| `neutral-200` | `#c2d0cd` |
| `neutral-300` | `#9fb3af` |
| `neutral-400` | `#7a8f8b` |
| `neutral-500` | `#5c6f6b` |
| `neutral-600` | `#42534f` |
| `neutral-700` | `#2c3a37` |
| `neutral-800` | `#1c2625` |
| `neutral-900` | `#121a1a` |

### 2.2 Primary (brand teal)

| Token | Hex |
| --- | --- |
| `primary-50` | `#eafdf7` |
| `primary-100` | `#bef9e5` |
| `primary-200` | `#9ff7d8` |
| `primary-300` | `#73f3c6` |
| `primary-400` | `#58f1bb` |
| `primary-500` | `#2eedaa` (brand) |
| `primary-600` | `#2ad89b` (hover) |
| `primary-700` | `#21a879` |
| `primary-800` | `#19825e` |
| `primary-900` | `#136447` |

### 2.3 Secondary (deep green-black surfaces)

| Token | Hex |
| --- | --- |
| `secondary-50` | `#e8e9e9` |
| `secondary-100` | `#b8bbba` |
| `secondary-200` | `#969a99` |
| `secondary-300` | `#666c6b` |
| `secondary-400` | `#484f4e` |
| `secondary-500` | `#1a2322` |
| `secondary-600` | `#18201f` |
| `secondary-700` | `#121918` |
| `secondary-800` | `#0e1313` |
| `secondary-900` | `#0b0f0e` |

### 2.4 Status scales

**Success (green)** uses `50 #e9f9ef` · `100 #baedcd` · `200 #99e4b5` · `300 #6bd893` · `400 #4ed17e` · `500 #22c55e` · `600 #1fb356` · `700 #188c43` · `800 #136c34` · `900 #0e5327`

**Warning (amber)** uses `50 #fef7e6` · `100 #fce7b0` · `200 #fadc8a` · `300 #f8cc55` · `400 #f7c234` · `500 #f5b301` · `600 #dfa301` · `700 #ae7f01` · `800 #876201` · `900 #674b00`

**Error (red)** uses `50 #ffeded` · `100 #ffc8c8` · `200 #ffadad` · `300 #ff8888` · `400 #ff7171` · `500 #ff4d4d` · `600 #e84646` · `700 #b53737` · `800 #8c2a2a` · `900 #6b2020`

**Info (blue)** uses `50 #ebf6ff` · `100 #c2e4ff` · `200 #a5d7ff` · `300 #7cc4ff` · `400 #62b9ff` · `500 #3ba7ff` · `600 #3698e8` · `700 #2a77b5` · `800 #205c8c` · `900 #19466b`

### 2.5 Brand aliases and accents

| Token | Hex / value | Use |
| --- | --- | --- |
| `brand` | `#2eedaa` | Marketing surfaces (`bg-brand`, `text-brand`) |
| `brand-hover` | `#2ad89b` | Hover state for brand |
| `brand-soft` | `#eafdf7` | Soft brand background |
| `lime` | `#a7f950` | Bright lime accent (glows, winner rings) |
| `border-subtle` | `#1f2a28` | Quieter than the default border |
| `ink` | `#0d1111` | Deepest surface / text on primary |
| `ink-soft` | `#141c1c` | Slightly raised ink surface |
| `active-bg` | `rgba(46,237,170,0.08)` | Active/selected tint |
| `active-bg2` | `rgba(46,237,170,0.32)` | Stronger active tint |
| `hero-bg` | `#0d1111` | Hero backgrounds |
| `text-muted` | `#999da2` | Muted text |
| `text-muted-brand` | `#e8e9e7` | Muted text on brand surfaces |
| `surface-subtle` | `rgba(250,250,250,0.02)` | Barely-there surface lift |

---

## 3. Semantic tokens (shadcn)

The **dark theme is canonical**. Light is a derived, usable counterpart. These
map to Tailwind utilities like `bg-background`, `text-foreground`,
`bg-card`, `border-border`, `ring-ring`.

### 3.1 Dark (default)

| Token | Hex | Figma meaning |
| --- | --- | --- |
| `--background` | `#0d1111` | Background/Base |
| `--foreground` | `#f1fff1` | Text/Primary |
| `--card` | `#141c1c` | Surface/Base |
| `--card-foreground` | `#f1fff1` | |
| `--popover` | `#1a2322` | Background/Raised |
| `--popover-foreground` | `#f1fff1` | |
| `--primary` | `#2eedaa` | Primary 500 |
| `--primary-foreground` | `#0d1111` | Text on primary button |
| `--secondary` | `#1a2322` | Secondary 500 |
| `--secondary-foreground` | `#f1fff1` | |
| `--muted` | `#141c1c` | |
| `--muted-foreground` | `#72736f` | Text/Secondary |
| `--accent` | `#182120` | Surface/Hover |
| `--accent-foreground` | `#f1fff1` | |
| `--destructive` | `#ff4d4d` | Error 500 |
| `--destructive-foreground` | `#0d1111` | |
| `--border` | `#2e3a38` | Border/Default |
| `--input` | `#2e3a38` | |
| `--ring` | `#2eedaa` | |

### 3.2 Light (derived)

| Token | Hex |
| --- | --- |
| `--background` | `#ffffff` |
| `--foreground` | `#121a1a` |
| `--card` | `#ffffff` |
| `--popover` | `#ffffff` |
| `--primary` | `#2eedaa` |
| `--primary-foreground` | `#0d1111` |
| `--secondary` | `#f3f7f6` |
| `--muted` | `#f3f7f6` |
| `--muted-foreground` | `#5c6f6b` |
| `--accent` | `#eafdf7` |
| `--accent-foreground` | `#136447` |
| `--destructive` | `#ff4d4d` |
| `--border` | `#dde7e5` |
| `--input` | `#dde7e5` |
| `--ring` | `#2eedaa` |

### 3.3 Charts and sidebar

Chart series (both themes): `chart-1 #2eedaa`, `chart-2 #3ba7ff`,
`chart-3 #f5b301`, `chart-4 #ff4d4d`, `chart-5 #22c55e`.

Sidebar tokens follow card surfaces: dark uses `sidebar #141c1c`,
`sidebar-accent #182120`, `sidebar-border #2e3a38`, with `sidebar-primary #2eedaa`.

---

## 4. Typography

### 4.1 Font families

| Role | Family | Variable | Notes |
| --- | --- | --- | --- |
| Body / sans (default) | **Plus Jakarta Sans** | `--font-jakarta` | Loaded via `next/font/google` |
| Headings (display) | **TASA Orbiter** | `--font-heading` | Brand display face. `.woff2` not in repo yet, so it falls back to Plus Jakarta Sans until the real face lands via `next/font/local`. All `h1..h6` use it automatically. |
| Mono | Geist Mono | `--font-mono` | Falls back to `ui-monospace` |
| Display (wordmarks) | **Bebas Neue** | `--font-bebas` | Condensed face for partner wordmarks, loaded via `next/font/google` weight 400 |

[`app/layout.tsx`](./app/layout.tsx) loads Plus Jakarta Sans and Bebas Neue with
`next/font/google` and sets their CSS variables on `<html>`.

In `globals.css` the base layer sets `h1..h6 { font-family: var(--font-heading); }`
and `button { cursor: pointer; }`.

### 4.2 Type scale

Apply headings with `font-heading`. Body and captions use the default sans.
Captions are uppercase with wide tracking.

| Utility | Size | Line height | Letter spacing | Weight |
| --- | --- | --- | --- | --- |
| `text-display-lg` | 56px | 1 | -0.04em | |
| `text-display-sm` | 48px | 1 | -0.04em | |
| `text-h1` | 40px | 1 | -0.04em | |
| `text-h2` | 32px | 1 | -0.04em | |
| `text-h3` | 28px | 1.2 | -0.02em | |
| `text-h4` | 24px | 1.2 | -0.02em | |
| `text-h5` | 20px | 1.2 | -0.02em | |
| `text-h6` | 18px | 1.2 | -0.02em | |
| `text-body-lg` | 18px | 1.45 | | |
| `text-body` | 16px | 1.45 | | |
| `text-body-sm` | 14px | 1.45 | | |
| `text-body-xs` | 12px | 1.45 | | |
| `text-caption-lg` | 14px | 1.2 | 0.12em | 600 |
| `text-caption-sm` | 12px | 1.2 | 0.12em | 600 |
| `text-caption-xs` | 10px | 1.2 | 0.16em | 600 |

---

## 5. Spacing, radius, and layout container

### 5.1 Radius

Base radius is `--radius: 0.5rem` (8px, the Figma "Rounded" button radius).
Derived utilities:

| Utility | Value |
| --- | --- |
| `rounded-sm` | `radius - 4px` |
| `rounded-md` | `radius - 2px` |
| `rounded-lg` | `radius` (8px) |
| `rounded-xl` | `radius + 4px` |
| `rounded-pill` / `rounded-full` | `999px` |

### 5.2 Page container

The whole app aligns to a single content width: `--container-page: 1440px`
(`max-w-page`). Put gutters on the outer element and cap content with an inner
`mx-auto max-w-page`, so the gutter only bites below the cap and wide screens
land on exactly this width. Nav, page body, and footer all share this cap.

### 5.3 Scrollbar utilities

Two reusable utilities exist in `globals.css`:

- `scrollbar-hide` hides the scrollbar.
- `custom-scrollbar` uses a thin 6px scrollbar with a `#4a4a4a` thumb and a
  transparent track.

---

## 6. Component patterns

Start with the shared components in the
[component inventory](./CONTRIBUTING.md#component-inventory). Use their props
and `className` to match the design system.

### 6.1 Button (the Boundless button system)

The button composes from independent axes. Defaults: `intent=primary`,
`appearance=solid`, `size=large`, `shape=rounded`.

- **intent**: `primary` | `secondary` | `white` | `destructive`
- **appearance**: `solid` | `outline` | `text`
- **size**: `small` (h-10, px-4, text-sm) | `large` (h-12, px-6, text-base)
- **shape**: `rounded` (rounded-lg) | `pill` (rounded-full)
- **iconOnly**: square icon button (width tracks height)
- **loading**: shows a `Loader2` spinner and blocks interaction

Anything that reads as an action button uses `Button`. Bespoke menu/combobox/
disclosure triggers and compact nav icon affordances that do not fit this system
may stay as semantic `<button>`s with their own layout.

Key state colors to preserve:
- Primary solid: `bg-primary-500 text-ink`, hover `bg-primary-400`, active `bg-primary-600`, focus ring `primary-200`, disabled `bg-[#1a2422] text-[#4a5a57]`.
- Destructive solid: `bg-error-500 text-white`, hover `bg-error-400`, active `bg-error-600`.
- Outline/text intents use tinted borders and `/8` background washes on hover.

```tsx
import { PlusIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';

export function ButtonExamples() {
  return (
    <>
      <Button>Primary large</Button>
      <Button intent='secondary' appearance='outline' size='small'>
        Secondary
      </Button>
      <Button intent='destructive'>Delete</Button>
      <Button appearance='text' shape='pill'>Text pill</Button>
      <Button iconOnly aria-label='Add'>
        <PlusIcon aria-hidden />
      </Button>
      <Button loading>Saving</Button>
    </>
  );
}
```

### 6.2 Cards

Use [`BuilderCard`](./components/cards/builder-card.tsx) for builder profiles
and [`OpportunityCard`](./components/cards/opportunity-card.tsx) for projects.
Pass the data as props using the [card types](./components/cards/types.ts).

---

## 7. Motion

A few named animations live in the theme (marketing surfaces mostly). Reuse
these rather than inventing timings:

- `animate-prize-scroll` runs an 18s linear vertical loop.
- `animate-card-rotate` steps through four rows in 10s.
- `animate-marquee-left` and `animate-marquee-right` run 48s horizontal loops.
- `animate-glow-in` fades and shifts the glow into place with `linear()` easing.

Use `motion-reduce:` variants to respect reduced motion preferences.

---

## 8. Architecture and conventions

See the [project structure](./README.md#project-structure) for the main folders.

- Use the typed [API client](./lib/api/client.ts). Run `npm run codegen:snapshot`
  to regenerate types from [`openapi.snapshot.json`](./openapi.snapshot.json).
  Use those types for API responses.
- Read validated public URLs from [`publicEnv`](./lib/env.ts).
- Use TanStack Query for server state. Keep UI state in components or hooks.
- Keep this app display-only. Creation and uploads belong in the main app.

---

## 9. Code style

Follow the [code style](./CONTRIBUTING.md#code-style) and aim for 80 columns.
Run the checks in the [pull request checklist](./CONTRIBUTING.md#pull-request-checklist).
