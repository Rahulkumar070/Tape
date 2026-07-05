# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Tape — marketing/landing page for a browser-based multitrack recording studio ("record, mix, and master tracks in your browser"). Currently a single-page Next.js site (Navbar + Hero + Waveform); no app functionality, backend, or tests exist yet.

## Commands

```bash
npm run dev     # start dev server (localhost:3000)
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint (flat config, eslint.config.mjs)
```

There is no test runner configured in this repo.

## Architecture

- **Next.js 16 App Router**, TypeScript, React 19. Routes live in `src/app`; there is currently only the root route (`src/app/page.tsx` + `layout.tsx`).
- **Path alias**: `@/*` maps to `src/*` (see `tsconfig.json`).
- **Tailwind CSS v4**, CSS-first config — there is no `tailwind.config.*` file. Theme tokens (colors, fonts) are defined as CSS custom properties and mapped via `@theme inline` directly in `src/app/globals.css`. Dark mode is handled with a `prefers-color-scheme` media query in the same file, not a `dark:` class strategy.
- **Component layout** under `src/components/`, organized by role rather than by feature:
  - `layout/` — page chrome (`Navbar`, `Container`). `Container` is the shared max-width/padding wrapper used inside sections.
  - `sections/` — page-section-level components composed into routes (e.g. `Hero`, which composes `Waveform`).
  - `ui/` — low-level reusable primitives (e.g. `Button`).
- **`Button` is polymorphic**: it renders a Next.js `Link` when passed an `href` prop, otherwise a native `<button>`. The prop types (`AsLink` / `AsButton`) enforce this at compile time — `href` and native button attributes are mutually exclusive. Follow this pattern rather than adding a separate `LinkButton` component.
- Fonts (Geist Sans/Mono) are loaded via `next/font/google` in `layout.tsx` and exposed as CSS variables consumed by `globals.css`.
- `public/hero.mp4` is a large (~12MB) asset — be mindful of this when working with the hero section.
