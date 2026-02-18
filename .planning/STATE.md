# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-02-16)

**Core value:** Every shadcn component must look indistinguishable from a native Tabler component — same colors, typography, spacing, borders, and shadows — while retaining full shadcn functionality and API.
**Current focus:** Phase 7: Demo Admin Dashboard — Plan 02 complete

## Current Position

Phase: 7 of 7 (Demo Admin Dashboard) — IN PROGRESS
Plan: 2 of 3 in current phase — COMPLETE
Status: 07-02 complete. Customers page with 52-row TanStack Table (sorting, filtering, pagination, row selection) and Revenue analytics page with 3 charts (line, area, bar) and 12-month breakdown table.
Last activity: 2026-02-18 — Phase 7 Plan 02 complete (customers data table + revenue analytics)

Progress: [█████████░] 95%

## Performance Metrics

**Velocity:**
- Total plans completed: 12
- Average duration: 5.0 min
- Total execution time: 0.89 hours

**By Phase:**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| 01    | 3     | 27m   | 9m       |
| 02    | 3     | 9m    | 3m       |
| 03    | 3     | 14m   | 4.7m     |
| 04    | 3     | 5m    | 1.7m     |
| 05    | 5/5   | 82m   | 16.4m    |
| 06    | 1/3   | 5m    | 5m       |
| 07    | 2/3   | 23m   | 11.5m    |

**Recent Trend:**
- Last 5 plans: 06-01 (5m), 06-02 (8m), 06-03 (8m), 07-01 (15m), 07-02 (8m)
- Trend: 07-02 fast — data table + revenue page, no deviations

*Updated after each plan completion*
| Phase 06-differentiators-automation P01 | 5 | 2 tasks | 89 files |
| Phase 06 P03 | 8 | 2 tasks | 9 files |
| Phase 07 P01 | 15 | 2 tasks | 10 files |
| Phase 07 P02 | 8 | 2 tasks | 3 files |

## Accumulated Context

### Decisions

Decisions are logged in PROJECT.md Key Decisions table.
Recent decisions affecting current work:

- Phase 1: CSS Theming Layer is critical path — 3-layer variable mapping (Tabler primitives → semantic meanings → shadcn aliases) must be complete before any component work
- Phase 1: Tailwind CSS v4 `@theme` directive enables design token mapping (CSS-first vs v3's JavaScript config)
- Phase 2: Top 10 most-used components first to validate theming layer before scaling to all 59
- All phases: YOLO mode enabled — maximum speed, auto-approve execution
- 01-01: Use Neutral base color instead of Slate for better Tabler alignment
- 01-01: Inter font self-hosted via next/font with weights 300-700 for performance and Tabler compatibility
- 01-02: Use hex color values in Layer 1 instead of oklch conversion for accuracy
- 01-02: Expose full Tabler shade scales as Layer 1 primitives for developer flexibility
- 01-02: Implement 6 core surface tokens (page, card, input, hover, elevated, secondary) for Phase 1
- 01-02: Manual token extraction via direct file reading instead of SCSS compilation for reliability
- 01-03: Heading sizes from Tabler formula ($font-size-base * multiplier), not arbitrary values
- 01-03: --input shadcn alias maps to border color (shadcn convention), not surface-input
- 01-03: Gray-100 for hover/secondary surfaces, gray-200 for borders (matches Tabler opacity-based values)
- Visual verification: @tailwindcss/postcss + postcss.config.mjs required for Tailwind v4 to compile utility classes
- Visual verification: @theme inline cannot use var() references to runtime variables — shadow values must be inlined
- 02-01: Badge required no structural changes — shadcn rounded-full pill shape already matches Tabler badge visual style
- 02-01: Textarea added via shadcn CLI then immediately transformed to match Input styling pattern
- 02-01: Transformation patterns established: border-radius reduction (buttons/cards=4px, inputs=6px), height compaction (-4px), background solidification (bg-white), shadow subtlety (shadow-sm->shadow)
- 02-02: Demo page requires "use client" when including interactive radix components (Dialog/Select/Dropdown need useState)
- 02-02: Table wrapped in Card with p-0 CardContent for flush edge rendering matching Tabler table-card pattern
- 02-02: SelectTrigger h-9->h-8 and sm h-8->h-7, maintaining consistent -4px height compaction across all interactive form controls
- 02-03: rounded-sm on table-container div gives standalone tables Tabler 4px border-radius; harmless when table is inside a Card
- 03-01: mcp-server initialized as its own git repo (sibling to Next.js project, independent npm package)
- 03-01: DATA_DIR detection uses __dirname 'dist' check to handle both tsx dev and compiled node layouts
- 03-01: transform-component prefixes output with CONFIRMED/INFERRED status comment for caller confidence awareness
- 03-01: NEXT_PROJECT_DIR env var with fallback to ../shadcn-tabler-skill sibling path for source file resolution
- 03-01: map-tokens accepts any string, searches all 6 categories (no --tabler- prefix enforcement)
- [Phase 03-02]: 10 confirmed components use exact Phase 2 class replacements; 49 inferred components use conservative universal patterns
- [Phase 03-02]: Token files expose only tokens with direct Tailwind class equivalents; all 65 JSON files derived from globals.css as single source of truth
- [Phase 03-03]: notifications/initialized must be sent without id field (JSON-RPC notification) for server to process subsequent method calls
- [Phase 03-03]: dist/ committed to mcp-server repo for reliability (no build step at Claude Code startup)
- [Phase 03-03]: .mcp.json uses absolute Windows paths in args[] for cross-environment compatibility
- 04-01: SKILL.md kept to 147 lines by moving all token tables and component examples to references/ directory
- 04-01: MCP calls declared MANDATORY in SKILL.md with explicit CRITICAL warning — no exceptions for simple components
- 04-01: Universal fallback for rounded-xl is rounded-md (not rounded-sm) — unknown components default to safer 6px; only confirmed interactive elements get 4px
- 04-01: Batch mode uses natural language trigger phrases — simpler UX, no CLI flag parsing needed
- 04-02: CLAUDE.md is a 30-line trigger-and-pointer hub — SKILL.md has the HOW, CLAUDE.md has the WHEN and WHERE
- 04-02: Auto-activation scoped to components/ui/ directory to avoid over-triggering
- 04-02: MCP server referenced by name and tool names so Claude knows exactly what to call
- 04-03: map-tokens is optional (Step 1b), not mandatory — only call when a specific token mapping is unclear during transformation
- 04-03: token-mapping.md retains offline/bulk reference role; map-tokens is for on-demand single-token resolution during active transformation
- 05-01: Install components individually (not batch) — shadcn CLI still prompts interactively for existing files even with --yes flag
- 05-01: Node.js spawn wrapper with stdout monitoring is the reliable method for shadcn CLI interactive prompts in non-TTY environments (Python unavailable)
- 05-01: form.json status=inferred with empty classReplacements — Form wraps React Hook Form, visual transformations belong in child Input/Label components
- 05-02: 6 of 18 components required no changes (checkbox, label, switch, progress, form, sonner) — already Tabler-compatible or use CSS variables
- 05-02: Toggle/ToggleGroup height compaction applies button sizing rules (h-9→h-8, h-8→h-7, h-10→h-9) as button-like interactive elements
- 05-02: Drawer side panels (left/right) retain no border radius — only top/bottom drawers get rounded-sm corners
- 05-03: Sheet has no border-radius on SheetContent — full-height/width side panel spans viewport edge by design
- 05-03: 10 structural components (aspect-ratio, avatar, breadcrumb, carousel, collapsible, pagination, resizable, scroll-area, separator, skeleton) verified as needing zero visual class changes
- 05-03: Pagination inherits rounded-sm from already-transformed Button via buttonVariants — no inline class changes needed
- 05-03: SidebarMenuButton, MenuAction, GroupAction, MenuBadge, MenuSubButton: rounded-md->rounded-sm as interactive elements
- 05-04: classReplacements sourced from actual TSX file inspection — not inferred universal patterns (ensures accuracy)
- 05-04: 18 components confirmed as no-change: checkbox, label, switch, progress, form, sonner, avatar, breadcrumb, aspect-ratio, carousel, collapsible, pagination, resizable, scroll-area, separator, sheet, skeleton, direction
- 05-04: MCP JSON data accuracy matters — inferred classReplacements for calendar, chart, input-otp, radio-group, toggle-group were incorrect and corrected during confirmation
- 05-05: Section helper component generates data-testid from single template — 46 testids in DOM from 1 template line (grep count in source will show 1, not 46)
- 05-05: Playwright fullPage screenshot crashes Chromium on very long pages — use viewport-only screenshot for showcase page baseline
- 05-05: Playwright Node API (chromium.launch()) faster than CLI for bulk baseline generation — bypasses webServer startup overhead
- [Phase 06-differentiators-automation]: CLI package is independent git repo (sibling to mcp-server); dist/ committed for zero-build reliability
- [Phase 06-differentiators-automation]: Data bundled inside CLI package (src/data/) not external path — works after npx install
- [Phase 06-differentiators-automation]: CSS injection idempotency via /* TABLER: inserted by shadcn-tabler migrate */ comment marker
- [06-02]: docs subcommand generates GitHub-readable markdown tables for classReplacements; italic no-changes note for zero-replacement components
- [06-02]: generateMarkdown() is a pure function — data loading and rendering cleanly separated
- [Phase 06]: Vanilla mode overrides CSS variables in segment layout style block — simpler than conditional globals.css import
- [Phase 06]: playwright installed as devDependency in CLI package — enables testing without requiring user pre-install
- [Phase 06]: pixelmatch threshold 0.1 captures real visual changes while tolerating anti-aliasing artifacts
- [07-01]: ThemeToggle moved from root layout to DashboardNavbar — fixed-position button removed, inline icon button added
- [07-01]: BreadcrumbNav rendered in each page.tsx rather than usePathname() mapping in navbar — simpler per-page control
- [07-01]: Recharts linearGradient used as native SVG JSX (lowercase), not Recharts named exports — they don't exist as named exports
- [07-02]: DataTable generic type params <TData, TValue> allow reuse across any data shape without type casting
- [07-02]: searchKey prop binds Input to a specific column filter — simpler API than exposing column filter state directly
- [07-02]: Revenue page LineChart uses dual Y-axis: left for revenue ($k), right for raw subscription count
- [07-02]: Revenue breakdown table uses native shadcn Table (not TanStack) — static 12-row display needs no interactivity

### Pending Todos

None yet.

### Blockers/Concerns

- ~~Phase 1: CSS variable naming convention must be established upfront to prevent hardcoding and missing foreground colors~~ → RESOLVED: 3-layer system implemented with clear naming conventions
- ~~Phase 2-7: All component work blocked until Phase 1 CSS Theming Layer complete (critical path)~~ → UNBLOCKED: Phase 1 complete with visual verification
- ~~Phase 2 note: Card border-radius (12px from shadcn `rounded-xl`) needs changing to Tabler's 4px during component transformation~~ → RESOLVED: rounded-xl -> rounded-sm in 02-01
- ~~Phase 2 note: Input bg-transparent needs changing to explicit white bg with Tabler input shadow~~ → RESOLVED: bg-white dark:bg-input implemented in 02-01
- ~~Phase 2: Remaining components (Table, Dialog, Select, Dropdown Menu) need CLI install + transformation~~ → RESOLVED: All 4 added and transformed in 02-02

## Session Continuity

Last session: 2026-02-18
Stopped at: Completed 07-02-PLAN.md. Customers TanStack Table + Revenue analytics page with 3 charts and breakdown table.
Resume file: .planning/phases/07-demo-admin-dashboard/07-02-SUMMARY.md
Next action: Phase 7 Plan 03 — Forms and settings pages
