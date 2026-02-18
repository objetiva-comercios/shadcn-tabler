---
phase: 06-differentiators-automation
plan: 03
subsystem: cli
tags: [playwright, pixelmatch, pngjs, visual-diff, html-report, next-layout]

# Dependency graph
requires:
  - phase: 06-01
    provides: "CLI scaffold with Commander.js and ESM structure"
  - phase: 06-02
    provides: "docs subcommand pattern (Commander Command export, dynamic import)"
  - phase: 05-05
    provides: "Showcase page with data-testid attributes on all 46 component sections"
provides:
  - "diff subcommand: Playwright screenshots + pixelmatch + self-contained HTML report"
  - "Vanilla rendering mode via ?vanilla=true query param on showcase page"
  - "app/showcase/layout.tsx — CSS variable override for stock shadcn appearance"
  - "buildHtmlReport() — pure function generating complete HTML with base64 images"
affects: []

# Tech tracking
tech-stack:
  added: [pixelmatch@7, pngjs@7, playwright@1 (peer/dev)]
  patterns:
    - "Dynamic playwright import with graceful error message for missing peer dep"
    - "CSS variable override pattern via Next.js segment layout + useSearchParams"
    - "Suspense boundary for useSearchParams in App Router client components"
    - "base64 data URI embedding for truly self-contained HTML reports"
    - "Per-element Playwright screenshot via locator('[data-testid]').all()"

key-files:
  created:
    - app/showcase/layout.tsx
    - shadcn-tabler-cli/src/commands/diff.ts
    - shadcn-tabler-cli/src/lib/report.ts
    - shadcn-tabler-cli/dist/commands/diff.js
    - shadcn-tabler-cli/dist/commands/diff.d.ts
    - shadcn-tabler-cli/dist/lib/report.js
    - shadcn-tabler-cli/dist/lib/report.d.ts
  modified:
    - shadcn-tabler-cli/src/index.ts
    - shadcn-tabler-cli/dist/index.js
    - shadcn-tabler-cli/package.json

key-decisions:
  - "Vanilla mode uses CSS variable override in segment layout — simpler than conditional globals.css import"
  - "Suspense boundary wraps useSearchParams consumer — required by Next.js App Router for client-side params"
  - "playwright installed as devDependency in CLI package — enables testing without requiring user to install"
  - "Dynamic import of playwright with @ts-expect-error — no type declaration needed at compile time"
  - "50 components captured (not 46) — Section helper also wraps container elements that have testids"
  - "pixelmatch threshold 0.1 — captures meaningful visual changes while tolerating anti-aliasing"
  - "HTML report is fully self-contained at ~1MB — no external dependencies, opens in any browser"

patterns-established:
  - "locator('[data-testid]').all() iterates all testid elements on page in DOM order"
  - "PNG.sync.read() / PNG.sync.write() for synchronous pixelmatch pipeline"
  - "Skip element screenshot on error (may be zero-size or offscreen)"
  - "buildHtmlReport() is a pure function — data preparation and rendering cleanly separated"

requirements-completed: [DIFF-01]

# Metrics
duration: 8min
completed: 2026-02-18
---

# Phase 6 Plan 03: diff Subcommand and Vanilla Rendering Mode Summary

**`npx shadcn-tabler diff` captures Playwright screenshots of all 50 showcase components in both vanilla shadcn and Tabler-styled modes, computes pixel diffs with pixelmatch, and outputs a ~1MB self-contained HTML report with three columns of base64-embedded images per component**

## Performance

- **Duration:** ~8 min
- **Started:** 2026-02-18T12:10:38Z
- **Completed:** 2026-02-18T12:18:00Z
- **Tasks:** 2
- **Files created:** 9 (1 Next.js layout + 2 CLI source + 2 CLI dist source + 2 CLI dist declarations + 1 package-lock + 1 package.json update)

## Accomplishments

- Created `app/showcase/layout.tsx` — segment layout that injects a `<style>` block resetting all Tabler CSS variables to stock shadcn neutral defaults when `?vanilla=true` is present. Uses `useSearchParams()` inside a `<Suspense>` boundary.
- Created `shadcn-tabler-cli/src/commands/diff.ts` — Commander `diff` subcommand that launches headless Chromium via Playwright, captures per-element screenshots using `[data-testid]` selectors, runs pixelmatch on matched pairs, and writes a self-contained HTML report.
- Created `shadcn-tabler-cli/src/lib/report.ts` — `buildHtmlReport()` pure function and `embedBase64()` utility. HTML report has sticky header with stats, card grid with 3-column image layout, green/blue border coding for no-diff vs has-diff.
- Updated `shadcn-tabler-cli/src/index.ts` to register `diffCommand` alongside migrate and docs.
- Validated against live dev server: 50 components captured, 150 base64 images embedded, 1MB output, zero errors.

## Task Commits

Each task was committed atomically:

1. **Task 1: Add vanilla rendering mode to showcase page** - `124d9ab` (feat) — demo project
2. **Task 2: Implement diff subcommand with Playwright screenshots and HTML report** - `87f4cf5` (feat) — CLI package

## Files Created/Modified

- `app/showcase/layout.tsx` — Next.js segment layout with conditional CSS variable reset for ?vanilla=true
- `shadcn-tabler-cli/src/commands/diff.ts` — diff Command with Playwright screenshot capture and pixelmatch pipeline
- `shadcn-tabler-cli/src/lib/report.ts` — ComponentComparison type, embedBase64(), buildHtmlReport()
- `shadcn-tabler-cli/src/index.ts` — Added diffCommand import and addCommand() registration
- `shadcn-tabler-cli/package.json` — Added pixelmatch, pngjs (runtime deps), playwright + @types/pngjs (dev deps)

## Decisions Made

- Vanilla mode overrides CSS variables in a segment layout `<style>` block — avoids conditional CSS import complexity
- playwright installed as devDependency in CLI to enable testing; dynamic import with graceful error on missing
- pixelmatch threshold 0.1 tolerates sub-pixel anti-aliasing differences while catching real visual changes
- HTML report is fully self-contained (~1MB) with base64 images — no external file dependencies

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] TypeScript error: Cannot find module 'playwright'**
- **Found during:** Task 2, first build attempt
- **Issue:** TypeScript couldn't resolve playwright types since it's not in CLI devDependencies
- **Fix:** Added `@ts-expect-error` directive on the import line; installed playwright as devDependency so runtime resolution works
- **Files modified:** `src/commands/diff.ts`, `package.json`
- **Commit:** included in `87f4cf5`

**2. [Rule 3 - Blocking] playwright not found at runtime when running from demo project dir**
- **Found during:** Task 2, first runtime test
- **Issue:** Dynamic import resolves relative to the module file (CLI dist/), not the cwd. Running from demo project dir doesn't help.
- **Fix:** Installed playwright as devDependency in CLI package so it's co-located with the CLI code
- **Files modified:** `package.json`, `package-lock.json`
- **Commit:** included in `87f4cf5`

## Issues Encountered

None beyond the two auto-fixed blocking issues above.

## User Setup Required

None — `playwright` is already installed as a devDependency in the CLI package. For npx production usage, users would need to install playwright separately.

## Next Phase Readiness

- Phase 6 is fully complete — all 3 plans executed (scaffold+migrate, docs, diff)
- Phase 7 (if it exists) can consume the generated diff reports for regression tracking
- The showcase `?vanilla=true` mode is a reusable testing primitive for any future visual comparison work

---
*Phase: 06-differentiators-automation*
*Completed: 2026-02-18*

## Self-Check: PASSED

- FOUND: app/showcase/layout.tsx
- FOUND: shadcn-tabler-cli/src/commands/diff.ts
- FOUND: shadcn-tabler-cli/src/lib/report.ts
- FOUND: shadcn-tabler-cli/dist/commands/diff.js
- FOUND: shadcn-tabler-cli/dist/lib/report.js
- FOUND: commit 124d9ab (Task 1 — vanilla rendering mode, demo project)
- FOUND: commit 87f4cf5 (Task 2 — diff subcommand, CLI project)
