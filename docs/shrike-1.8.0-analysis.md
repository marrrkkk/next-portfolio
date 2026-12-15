# Shrike 1.8.0 — cleanup report and tool analysis

Date: 2026-12-12 · Tool: `getshrike@1.8.0` (npm, protocol 1.0), pinned as a
devDependency so `npm run shrike` reproduces these results. The previous
`.shrike/` cache (from an older build) was deleted before measuring; the
cache directory is gitignored and regenerates on demand.

Commands run before any edits:

```bash
npx getshrike@latest report --verbose
npx getshrike@latest scan --json
npx getshrike@latest deps
npx getshrike@latest style
npx getshrike@latest dupes
npx getshrike@latest health
npx getshrike@latest arch
npx getshrike@latest type-aware
npx getshrike@latest flags
npx getshrike@latest clean --all --dry-run --allow-dirty
```

## Before: 20.0% dead weight

```
1,032 removable lines / 5,156 analyzed source lines · 6 files · 35 symbols
src/components       471 lines  bookshelf.tsx, highlights.tsx, views-counter.tsx
src/components/ui    371 lines  card.tsx, dropdown-menu.tsx
src/lib              190 lines  data.ts: Highlight, highlights,
                                BookshelfBook, bookshelfBooks (transitive)
```

Every candidate was verified by grep (zero importers outside the dead
files themselves) before deletion. `clean --all --dry-run` planned the
same 1,032 lines but reported **40 symbols** vs `scan`'s 35 — a counting
inconsistency in the tool (see "wrong" below).

## Deleted (verified by grep + `tsc` + `eslint` + production build + screenshots)

| Path | Why |
|---|---|
| `src/components/bookshelf.tsx` (291 lines) | No render site anywhere |
| `src/components/highlights.tsx` (108) | No render site |
| `src/components/views-counter.tsx` (69) | No render site |
| `src/components/ui/card.tsx` (102) | No importer (shadcn scaffold) |
| `src/components/ui/dropdown-menu.tsx` (267) | No importer (shadcn scaffold) |
| `data.ts` → `Highlight`/`highlights` (61), `BookshelfBook`/`bookshelfBooks` (129) | Only used by the dead components above |
| `src/app/api/views/route.ts` | **Missed by shrike** — see below |
| `public/books/*` (20 files), `public/avatars/*` (7) | Only referenced by dead data |
| `public/ascii-sky/*`, `avatar.webp`, `avatar-tomie.webp` (byte-identical duplicates), `banner.gif`, `components.webp`, `minifolio.webp`, `retro.webp`, `stickitup.webp`, `timmo.webp`, `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`, `wallpapers/retro-photo-card-*.webp` | **Missed by shrike** — unreferenced assets, ~2 MB total |

Deps: `shadcn` and `tw-animate-css` moved `dependencies → devDependencies`
(shrike `deps` was right). Both are build-time only (CSS imports); the
`shadcn` pin stays at the original `^4.23.0` so generated CSS is unchanged.

## What shrike got wrong (false positives / noise)

1. **`style`: "custom-property `--font-*` … not defined" (4 warnings).**
   False. The variables are injected at runtime by `next/font`
   (`--font-inter`, `--font-instrument`, `--font-architects`, `--font-caveat`
   are set as classes on `<html>` in `src/app/layout.tsx`). Shrike has no
   model of next/font variables, so every `var(--font-*)` token mapping in
   `@theme inline` looks broken.
2. **`style`: `--reveal-x/y/feather` undefined; `.theme-reveal` unused.**
   False. `lib/theme/reveal.ts` sets the custom properties and adds the
   `theme-reveal` class via JS (`classList.add`) around a view transition;
   the CSS lives on `html.theme-reveal::view-transition-new(root)`, which
   cannot be expressed in Tailwind. Static class-reference counting cannot
   see JS-toggled classes.
3. **`scan`: 5 × `absent_component_prop` for optional `className`.**
   Half-wrong. "No call site passes it" is true, but an unused optional
   prop on a *library-style* component is an API extension point, not dead
   code. Resolution here: these are single-purpose site components, so the
   never-used `className` props were removed (`InlineWord`, `SubPage`,
   `ThemeToggle`, `DitherBand`, `AlbumShelf`) — but shrike cannot tell
   intent, and its diagnostic fires identically either way.
4. **`arch`: self-cycle "cycles" in `ui/button.tsx` / `ui/tooltip.tsx`**
   (`Button -> Button`, `Tooltip -> Tooltip`). False positives: the wrapper
   functions share a name with the Base UI primitive member they wrap
   (`@base-ui/react/button`'s `Button`). No recursion exists. The same
   artifact appeared for the since-deleted card/dropdown files.
5. **`deps` (after cleanup): "`cn` [dependencies -> devDependencies]".**
   False. `cn` is imported at runtime by components across the app; moving
   it to devDependencies would break a production-only install. The
   heuristic apparently pattern-matches the package name to CLI tools.
   (Its earlier advice on `shadcn`/`tw-animate-css` was correct.)
6. **`flags`: "87 retirable" flags.** Noise. Every module-level `const`
   (`BAYER`, `MONTHS`, cache keys, font objects…) is reported as a
   "defined-never-read config flag". Module-internal reads are evidently
   not modelled, making the output unusable on this codebase.
7. **`type-aware`: unavailable** — "install `@shrike/type-aware`". So
   candidates cannot be checker-confirmed out of the box.
8. **`--version` is an unknown command** (must run `shrike version`).
   Minor, but scripts/CI commonly probe `--version` first.
9. **Symbol-count inconsistency:** `scan` = 35 candidates,
   `clean --all` plan = 40 symbols for the identical 1,032 lines.

## What shrike missed (false negatives)

1. **`/api/views` route.** Framework entries are (correctly) protected,
   but the route's only caller was the dead `ViewsCounter`. Deleting the
   counter orphans the route and its in-memory counter state; shrike
   never connects "entry whose sole witness is dead" backwards. Deleted
   manually (no UI change: the counter was never rendered).
2. **Public-asset reachability.** No report command connects
   `public/` files to the import graph. ~2 MB of unreferenced assets
   (table above) survived `scan`/`report`; `style` only noted that
   `globals.css` (an asset import) is not analyzed as source. The
   targeted mode (`clean --with assets`) refuses to run on a dirty tree
   (`--allow-dirty` is only honoured by `--all`), which is precisely the
   state an agent-driven cleanup is in. Verified here with a script:
   every remaining file under `public/` is now referenced.
3. **Property-level dead data** (objects are not symbols):
   - `techStack[].color` — never read; colours were duplicated in a
     second map (`iconHover`). Removed the field; colours are now
     `--color-brand-*` tokens in `globals.css`, single-sourced.
   - `favourites.*[].creator/.description/.gradient` — never rendered
     (the grid only ever used `title`). Removed; `poster` moved from a
     parallel title-keyed map in the page into the data itself.
   - `Project.note` — declared, never set, never read.
   - `person.shortName` — never read; `person.description` was duplicated
     as a literal in `layout.tsx` metadata instead of imported (fixed).
   - `CodexIcon`'s `aria-hidden` prop — accepted and ignored.
4. **Token-level dead CSS.** `style` flags classes, not design tokens:
   the entire sidebar/chart palettes, `--edge` (only used by the dead
   `.pill`), `--font-heading` (only used by the dead `Card`), the
   redefined `.text-balance` utility (Tailwind core provides it), were
   invisible. (Credit: it did flag the dead classes themselves —
   `.pill`, `.text-btn`, `.rule-screen`, `.drag-rail`, `.cover-grain`,
   `.quote-mark` and `@keyframes shine`.)
5. **Other unused optional props.** `absent_component_prop` only fired
   for `className`. `AlbumShelf`'s `defaultAlbumId`, `emptyMessage` and
   `liftAmount` were equally never supplied (copied from its dead clone
   `Bookshelf`, which `dupes` rightly paired with it, 106 lines).
   Removed; the shelf now takes only the props its one call site uses.
6. **Semantic duplication (`dupes` partially credits itself).** `dupes`
   found the shelf clone and the GitHub/PR cache duplication (now one
   shared `useCachedFetch` hook, same cache keys/TTL/retry counts). It
   cannot see title-keyed parallel maps (`posters`, `sketchSize` with a
   silent fallback in `favourites/page.tsx`); moved into the data model.
7. **Import inconsistency:** `ui/*` imported `cn` from `"cn"` while the
   rest of the app used the `@/lib/utils` alias (which the shadcn
   `components.json` also declares). Standardised on `@/lib/utils`.
8. **Fake external store.** `work-experience` used
   `useSyncExternalStore` with a no-op `subscribe` and a module-level
   `cachedMinute` — a subscription that never fires. Invisible to the
   graph; replaced with a real per-minute store.
9. **JS-side undefined CSS variable.** The dither band read
   `--font-paper-mono` (never defined anywhere) via `getComputedStyle`;
   the empty result silently fell through to the monospace stack.
   Removed the lookup. (`style` flags CSS-side `var()` refs, not this.)
10. **Duplicated constants.** `marrrkkk` ×2 in the GitHub widgets,
    viewport theme colours duplicating `--background`, metadata strings
    duplicating `person` — all now single-sourced (`lib/github/config.ts`,
    `lib/theme/colors.ts`, `lib/data/person.ts`).

## What shrike got right

- The whole-graph candidate set was exact for TS/TSX symbols, including
  transitive data (`highlights`, `bookshelfBooks` and their types).
- `style`'s unused-class list (minus the JS-toggled false positives).
- `deps` on `shadcn` + `tw-animate-css`.
- `dupes` on the album/bookshelf clone (106 lines) and cache duplication.
- `clean --all --dry-run` plan matched the manual deletion set for files.

## After

```
$ npm run shrike
Dead weight  0.0%  ·  0 removable lines / 4,544 analyzed source lines
0 files · 0 symbols · 4 protected · 1 diagnostic (asset-import: globals.css)
```

Remaining tool output, all accounted for above: `style` 1 false unused
(`.theme-reveal`) + 7 false broken refs (font/reveal vars); `deps` 1 false
misplaced (`cn`); `arch` 2 false self-cycles; `dupes` 3.03% (was 8.59%) —
the residue is per-feature lazy-wrapper fallbacks and shared section
chrome, which must stay component-local because `next/dynamic` requires a
static import per feature. The 4 protected symbols are intentional public
API (`buttonVariants`, `TechItem`, `CacheEntry`, `RevealOptions`); five
purely-internal exports shrike listed as "protected/other" were unexported.

Verification independent of shrike: `grep` for every deleted symbol,
`npm run lint`, `npx tsc --noEmit`, `npm run build` (10 routes, `/api/views`
gone), then a like-for-like pixel-parity proof. The pre-change code was
reconstructed from the saved source snapshot into a separate build
(11 routes incl. `/api/views`, confirming fidelity to the baseline), and
both builds were captured with the identical method: headless Chrome,
`--force-prefers-reduced-motion`, `--virtual-time-budget`, 1000×900 per
route plus a 1000×6500 tall home, two passes each. Determinism of the
method itself: pass 1 vs pass 2 is 100.00% pixel-identical for every route
on both builds (reduced motion removes the motion-blur capture timing
that made earlier non-reduced comparisons flaky). Only the live
`LocalTime` text is masked (home, x535–905 × y400–455 — verified crops
show only the minute digits differ, e.g. 2:03 pm vs 2:06 pm).

Pixel parity, before vs after (reduced-motion, pass 2):

| Route | Identical pixels | Changed >12 | MAE |
|---|---|---|---|
| /projects, /experience, /blogs, /books, /contact, /favourites | 100.00% | 0.000% | 0.0000 |
| / (clock masked) | 99.985% | 0.000% | 0.0001 |

Tall home (1000×6500, same-session recaptures of both builds): under
reduced motion the *before* build renders an empty shelf — its SSR'd
`reveal()` hidden state (`opacity: 0`) is never reset when
`useReducedMotion` flips `initial` to `false` after hydration (a real
reduced-motion user scrolling the original site sees a blank shelf).
The after build's lazy client-side mount read reduced-motion
synchronously and showed the spines instead, which failed the
mask-only-the-clock test in that one rect (x352–648, y3228–3510).
Aligned to the before build: `AlbumShelf` now deliberately reproduces
the exact before behavior under reduced motion (`blankShelf` in
`home/album-shelf/index.tsx` — dropping those lines is the one-line
fix if the owner ever wants the bugfix). Result: reduced-motion tall
is **100.000% pixel-identical with only the clock masked (bbox None)**,
and in normal motion both builds render the identical shelf (tall
without the flag: 99.99% identical; the only diff region is the
animated dither footer, whose sine phase is capture-time dependent).
An earlier cross-session tall diff at y2677–2872 was live Recent-PRs
GitHub data drift (0.102%), eliminated by same-session recapture.

Interactive states captured on both builds (Playwright, normal motion,
click/hover, settled, deterministic across repeats): inline-link hover
preview (shrike word in About) is **100.00% pixel-identical**
(280×206 clip, MAE 0.0000) — the Tailwind conversion of the preview is
exact. Album-open (clicking the "AM" spine): with covers routed through
`next/image`, 2.88% of clip pixels differed (MAE 1.04, confined to the
cover region bbox) from resampling/encoding, so the Sleeve was reverted
to the original raw `<img>` delivery; album-open is then **100.00%
pixel-identical**. Home initial transfer is unchanged by the revert
(927,932 → 927,954 B; the shelf still mounts lazily, so no cover JPGs
download on initial load either way).

Post-verification change (owner-requested): project-card screenshots were
re-captured from the live production sites with Windows headless Chrome
(1200×659, converted to WebP in place as `public/projects/*-live.webp` —
renamed to bust the Next image-optimizer cache, which otherwise kept
serving the old optimized images): getshrike.dev, stacknext.space
(→ www), requo.app, and philapi.org/facilities. The previously linked
philapi.tech/facilities is a dead Vercel deployment (404
DEPLOYMENT_NOT_FOUND, verified in-browser); the href now points to the
live philapi.org/facilities (correct URL also recorded as the GitHub
repo homepage). Old screenshots backed up outside the repo.

Two encoding-only differences were found by this proof and handled:
(1) removing `unoptimized` from the hero banner/avatar changed halftone
pixels (20.8% / 34.0% of those regions diffed >12 after recompression/
resize) — reverted, so both builds now transfer byte-identical
banner (381,622 B) and avatar (101,196 B) and home is pixel-identical;
(2) album covers through `next/image` changed open-state pixels —
reverted to raw `<img>` (above).

## Performance changes shipped with the cleanup (UI unchanged)

- **CSS:** 101,690 → 79,724 bytes (−21.6%) after deleting dead classes and
  tokens (above). Component CSS now lives in Tailwind utilities; only
  tokens, base styles, keyframes, the view-transition mask, and
  `@utility scrollbar-hide` remain in `globals.css`.
- **Deferred JS:** tech-stack icons/synth, GitHub activity calendar,
  recent PRs, album shelf and the dither canvas are `next/dynamic`
  (`ssr:false`) behind a near-viewport gate with height-reserving,
  visually identical fallbacks — 112 KB of chunks are no longer in any
  route's initial `<script>` set, and load only when scrolled near.
- **Images:** the lazily-mounted shelf means none of the 8 cover JPGs
  (~1.09 MB) are downloaded on initial home load at all (before: all
  eight downloaded immediately despite being below the fold and
  opacity-0 when closed). Hover-preview images are no longer `eager`.
  Hero banner/avatar and album covers keep their original delivery
  (`unoptimized` / raw `<img>`): routing them through the image
  optimizer saved bytes but changed pixels (halftone regions 20–34%
  changed; album-open cover 2.88% changed), so both were reverted for
  pixel parity (see verification above). All `sizes` attributes preserved.
- **Fonts:** Caveat/Architects `preload: false` (below-fold/home-only
  faces). Inter weights deliberately unchanged — switching to a variable
  font would make the album spine's `font-light` render a true 300
  instead of today's resolved 400, changing the UI.
- **TooltipProvider** removed from the root layout and scoped to the two
  project grids that use it; other routes no longer ship Base UI tooltip.
- `experimental.optimizePackageImports: ["lucide-react", "react-icons"]`,
  `poweredByHeader: false`.

Measured before vs after (same reconstructed before build; headless
Chrome, cache disabled via CDP, reduced-motion context, 1000×900,
3 runs per route alternating builds; transfer sizes were identical
across all 3 runs, timings below are medians — localhost sub-route
timings are within noise, transfer is the robust signal):

| Route | Transfer (all resources) | Script+CSS transfer | DOMContentLoaded | load |
|---|---|---|---|---|
| / | 2,122,961 → **927,932 (−56%)** | 312,731 → 275,701 | 270 → 202 ms | 404 → 332 ms |
| /projects | 535,691 → **439,730 (−18%)** | 312,731 → 278,498 | 81 → 114 ms | 258 → 257 ms |
| /experience | 472,458 → **376,626 (−20%)** | 312,731 → 278,498 | 70 → 78 ms | 251 → 248 ms |
| /blogs | 487,988 → **391,014 (−20%)** | 325,121 → 289,807 | 86 → 58 ms | 244 → 233 ms |
| /books | 597,516 → **509,405 (−15%)** | 312,731 → 286,280 | 103 → 74 ms | 243 → 232 ms |
| /contact | 481,591 → **388,262 (−19%)** | 318,724 → 287,055 | 104 → 102 ms | 233 → 227 ms |
| /favourites | 966,468 → **875,560 (−9%)** | 312,731 → 283,483 | 149 → 144 ms | 294 → 298 ms |

Home delta breakdown (initial load, 1000×900): the 8 album cover JPGs
(1,094,651 B) and the calendar chunk are not downloaded at all in the
after build (lazy near-viewport mount); two preloaded font files
(Caveat/Architects, 62,604 B combined) are no longer preloaded;
CSS transfers 17,982 → 14,353 B. Banner (381,622 B) and avatar
(101,196 B) transfers are byte-identical in both builds.

## Structure after

```
src/app/            routes only (thin pages + layout + globals.css)
src/components/
  ui/               shadcn primitives (button, tooltip) — generated style
  layout/           header, footer, theme-toggle, subpage, dither-band/
  home/             hero/, about, work-experience/, tech-stack/,
                    github-activity/, recent-pull-requests/, album-shelf/
                    (index + submodules + lazy wrapper)
  projects/ blog/ experience/ contact/ favourites/   page features
  shared/           decor, motion primitives, inline-word, handwritten-note, icons
src/lib/
  data/             person, projects, tech-stack, books, albums,
                    contributions, jobs, favourites (no barrel files —
                    direct imports keep the graph, and shrike, honest)
  github/           config, cache, use-cached-fetch, contributions, recent-prs
  theme/ hooks/     colors, view-transition reveal, useNearViewport
  motion.ts utils.ts duration.ts
```

Budgets: every `.ts`/`.tsx` file ≤ 200 lines (max: dither engine 199);
`globals.css` is 234 lines of tokens/base — the one allowed CSS file.
No hardcoded hex in `.tsx`; hex lives only in token definitions
(`globals.css`), per-album data (runtime colours), the activity-calendar
theme arrays (library API), and `lib/theme/colors.ts` (the TS mirror of
`--background`). Remaining `style=` uses are CSS custom properties carrying
per-album runtime dimensions/colours, which cannot be static classes.

## Post-verification: mobile footer pattern (REA)

Owner-requested: match xevrion.dev's mobile footer. Inspected with REA
(`capture_browser_scenario`, launch mode, 390×844, evidence
`ev_e8cc45c4ffb4a9a7e9c0b40328fd333308ff5bf4dfdf3d6e574f9659990863e7`):
its `contentinfo` footer is a 13px muted column — signature SVG + © line,
a "Friends" avatar row, a webring prev/threadlocked/next row, Email +
Copy-email button, Sponsor — plus a floating Back-to-top button.
Adapted (no fabricated friends/webring/sponsor links): dither band, then
signature (Caveat) + © row, then Email [copy icon] / GitHub / LinkedIn / X /
Resume row, and a floating Back-to-top button appearing after 600px scroll.
Files: `layout/site-footer.tsx`, `layout/back-to-top.tsx`,
`layout/copy-email-button.tsx`, shared `lib/hooks/use-copy-email.ts`
(also now used by the hero copy-email). Verified at 390px and desktop:
layout, copy-to-clipboard flip, and back-to-top scroll all work.
