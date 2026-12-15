# markalvarez.dev

Portfolio of Mark Louie Alvarez — Next.js 16 (App Router, Turbopack,
Cache Components), React 19, Tailwind CSS v4 + shadcn/ui (Base UI),
Motion, next-themes.

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # production build (type-checks)
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run shrike     # dead-code report (getshrike, pinned devDependency)
```

## Structure

- `src/app/` — routes only: thin pages, root layout, `globals.css`.
- `src/components/ui/` — shadcn primitives (`button`, `tooltip`).
- `src/components/layout/` — header, footer (dither-band), theme toggle, subpage shell.
- `src/components/home/` — home sections (hero, about, work experience,
  projects grid via `projects/`, tech stack, GitHub activity, recent PRs, album shelf).
- `src/components/{experience,contact,projects}/` — page features.
- `src/components/shared/` — decor rules, motion primitives, inline links, icons.
- `src/lib/data/` — content data, one module per domain, imported directly
  (no barrel files).
- `src/lib/github/` — shared cached-fetch hook + GitHub transforms.
- `src/lib/theme/`, `src/lib/hooks/` — theme colours/reveal, viewport hook.

Conventions: every TS/TSX file ≤ 200 lines. Styling is Tailwind utilities
in the component; `globals.css` holds only design tokens, base element
styles, keyframes, the theme-toggle view-transition mask, and the
`scrollbar-hide` utility. No hardcoded hex outside token definitions and
runtime data (album colours). Below-the-fold home widgets load lazily
(`next/dynamic` behind a near-viewport gate) with height-reserving
fallbacks.

## Dead code

Cleanup history, what Shrike 1.8.0 got right/wrong/missed, and the
performance changes that came with it:
[docs/shrike-1.8.0-analysis.md](docs/shrike-1.8.0-analysis.md).
