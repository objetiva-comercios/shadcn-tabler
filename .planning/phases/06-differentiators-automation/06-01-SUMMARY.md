---
phase: 06-differentiators-automation
plan: 01
subsystem: cli
tags: [commander, typescript, esm, fast-glob, shadcn, tailwindcss]

# Dependency graph
requires:
  - phase: 03-mcp-server
    provides: "Component JSON transformation rules (60 files) and token JSON files (6 files)"
  - phase: 05-complete-component-coverage
    provides: "All 60 confirmed/inferred component classReplacements used by migrate command"
provides:
  - "shadcn-tabler-cli/ npm package with bin entry point"
  - "migrate subcommand: finds .tsx files, applies classReplacements, injects Tabler CSS"
  - "CSS injection with idempotency marker"
  - "Bundled 60 component + 6 token JSON files inside CLI package"
affects: [06-02, 06-03]

# Tech tracking
tech-stack:
  added: [commander@14, fast-glob@3, tsx@4, typescript@5]
  patterns:
    - "ESM-native CLI with NodeNext module resolution"
    - "Data bundled inside package (src/data/) instead of external path"
    - "Idempotency via TABLER_MARKER comment in globals.css"

key-files:
  created:
    - shadcn-tabler-cli/package.json
    - shadcn-tabler-cli/tsconfig.json
    - shadcn-tabler-cli/src/index.ts
    - shadcn-tabler-cli/src/lib/types.ts
    - shadcn-tabler-cli/src/lib/transformer.ts
    - shadcn-tabler-cli/src/lib/data-loader.ts
    - shadcn-tabler-cli/src/lib/css-injector.ts
    - shadcn-tabler-cli/src/data/tabler-css.ts
    - shadcn-tabler-cli/src/commands/migrate.ts
    - shadcn-tabler-cli/src/data/components/*.json (60 files)
    - shadcn-tabler-cli/src/data/tokens/*.json (6 files)
  modified: []

key-decisions:
  - "CLI package is an independent git repo (sibling to shadcn-tabler-skill and mcp-server)"
  - "dist/ committed to CLI repo for reliability (no build step required at runtime)"
  - "Data bundled inside package (not external path reference) — simpler resolution, works after npx install"
  - "Idempotency marker is a CSS comment so it survives formatting and manual edits"
  - "migrate --path defaults to '.' so it works from project root without flags"
  - "CSS injection prepends (before @import lines) so Tabler variables are defined first"

patterns-established:
  - "loadAllComponents() returns all ComponentData in a Map for O(1) per-file lookup"
  - "resolveDataDir() checks __dirname for 'dist' string to support both dev (tsx) and compiled (node) layouts"
  - "migrate searches app/globals.css then src/app/globals.css then styles/globals.css — first match wins"

requirements-completed: [DIFF-02]

# Metrics
duration: 5min
completed: 2026-02-18
---

# Phase 6 Plan 01: CLI Scaffold and Migrate Subcommand Summary

**`npx shadcn-tabler migrate --path <project>` applies Tabler class replacements to all components/ui/*.tsx files and injects full 3-layer CSS variable system into globals.css with idempotency**

## Performance

- **Duration:** ~5 min
- **Started:** 2026-02-18T11:57:37Z
- **Completed:** 2026-02-18T12:02:02Z
- **Tasks:** 2
- **Files created:** 89 (11 source + 14 dist + 60 component JSON + 6 token JSON - 2 config)

## Accomplishments

- Created `shadcn-tabler-cli/` as independent ESM TypeScript package with Commander.js and `shadcn-tabler` bin entry
- Bundled all 60 component JSON files and 6 token JSON files inside the CLI package for zero-config usage
- Implemented `migrate` subcommand that finds .tsx files via fast-glob, applies class replacements, and injects Tabler CSS
- CSS injection is fully idempotent — `/* TABLER: inserted by shadcn-tabler migrate */` marker prevents double injection
- Build compiles with zero TypeScript errors; smoke-tested against shadcn-tabler-skill (5 components transformed, CSS injected)

## Task Commits

Each task was committed atomically:

1. **Task 1: Scaffold CLI package with Commander.js and bundle MCP data** - `866a31a` (feat)
2. **Task 2: Implement migrate subcommand with CSS injection and class replacement** - `7905173` (feat)

## Files Created/Modified

- `shadcn-tabler-cli/package.json` - ESM package config, commander + fast-glob deps, bin: shadcn-tabler
- `shadcn-tabler-cli/tsconfig.json` - ES2022 NodeNext strict config with resolveJsonModule
- `shadcn-tabler-cli/src/index.ts` - Commander program, migrate registered, diff/docs commented for future plans
- `shadcn-tabler-cli/src/lib/types.ts` - ComponentData, TokenMapping, TokenCategory interfaces (exact copy from mcp-server)
- `shadcn-tabler-cli/src/lib/transformer.ts` - applyClassReplacements() with word-boundary regex (exact copy from mcp-server)
- `shadcn-tabler-cli/src/lib/data-loader.ts` - loadComponentData, loadAllComponents, listComponents, resolveDataDir()
- `shadcn-tabler-cli/src/lib/css-injector.ts` - injectTablerCss() with idempotency check
- `shadcn-tabler-cli/src/data/tabler-css.ts` - TABLER_CSS string + TABLER_MARKER constant, full 3-layer CSS
- `shadcn-tabler-cli/src/commands/migrate.ts` - migrate Command with --path option, fast-glob, transformation loop
- `shadcn-tabler-cli/src/data/components/*.json` - 60 component transformation rules (copied from mcp-server)
- `shadcn-tabler-cli/src/data/tokens/*.json` - 6 token category files (copied from mcp-server)

## Decisions Made

- CLI package is an independent git repo (sibling to shadcn-tabler-skill and mcp-server) — matches mcp-server pattern
- dist/ committed to CLI repo so users can run `node dist/index.js` without a build step
- Data bundled inside package (not an external path reference) — works after `npx shadcn-tabler` install
- Idempotency marker is a CSS comment that survives formatting and manual CSS edits
- CSS injection prepends before existing content (before @import lines) so Tabler vars are available throughout
- `migrate --path` defaults to `.` enabling `npx shadcn-tabler migrate` from project root

## Deviations from Plan

None — plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None — no external service configuration required.

## Next Phase Readiness

- CLI scaffold ready for 06-02 (diff subcommand) and 06-03 (docs subcommand)
- `src/index.ts` has placeholder commented imports for diff and docs commands
- All transformation data is bundled — diff and docs can reuse the same data-loader and transformer

---
*Phase: 06-differentiators-automation*
*Completed: 2026-02-18*

## Self-Check: PASSED

- FOUND: shadcn-tabler-cli/src/commands/migrate.ts
- FOUND: shadcn-tabler-cli/src/lib/css-injector.ts
- FOUND: shadcn-tabler-cli/src/data/tabler-css.ts
- FOUND: shadcn-tabler-cli/dist/index.js
- FOUND: 60 component JSON files
- FOUND: 6 token JSON files
- FOUND: commit 866a31a (Task 1)
- FOUND: commit 7905173 (Task 2)
