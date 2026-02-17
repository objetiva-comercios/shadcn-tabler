# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-02-16)

**Core value:** Every shadcn component must look indistinguishable from a native Tabler component — same colors, typography, spacing, borders, and shadows — while retaining full shadcn functionality and API.
**Current focus:** Phase 4: Claude Code Skill — Plan 01 complete (SKILL.md + references/ directory)

## Current Position

Phase: 4 of 7 (Claude Code Skill) — In Progress
Plan: 1 of 2 in current phase — COMPLETE
Status: Phase 4 Plan 01 complete. SKILL.md created with YAML frontmatter and MCP-first workflow. 3 references/ files created.
Last activity: 2026-02-17 — Phase 4 Plan 01 complete (SKILL.md 147 lines, references/token-mapping, transformation-patterns, universal-patterns)

Progress: [███████░░░] 64%

## Performance Metrics

**Velocity:**
- Total plans completed: 8
- Average duration: 5.0 min
- Total execution time: 0.67 hours

**By Phase:**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| 01    | 3     | 27m   | 9m       |
| 02    | 3     | 9m    | 3m       |
| 03    | 3     | 14m   | 4.7m     |
| 04    | 1     | 3m    | 3m       |

**Recent Trend:**
- Last 5 plans: 03-01 (4m), 03-02 (7m), 03-03 (3m), 04-01 (3m)
- Trend: Consistent execution speed

*Updated after each plan completion*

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

### Pending Todos

None yet.

### Blockers/Concerns

- ~~Phase 1: CSS variable naming convention must be established upfront to prevent hardcoding and missing foreground colors~~ → RESOLVED: 3-layer system implemented with clear naming conventions
- ~~Phase 2-7: All component work blocked until Phase 1 CSS Theming Layer complete (critical path)~~ → UNBLOCKED: Phase 1 complete with visual verification
- ~~Phase 2 note: Card border-radius (12px from shadcn `rounded-xl`) needs changing to Tabler's 4px during component transformation~~ → RESOLVED: rounded-xl -> rounded-sm in 02-01
- ~~Phase 2 note: Input bg-transparent needs changing to explicit white bg with Tabler input shadow~~ → RESOLVED: bg-white dark:bg-input implemented in 02-01
- ~~Phase 2: Remaining components (Table, Dialog, Select, Dropdown Menu) need CLI install + transformation~~ → RESOLVED: All 4 added and transformed in 02-02

## Session Continuity

Last session: 2026-02-17
Stopped at: Completed 04-01-PLAN.md. SKILL.md (147 lines) + 3 references/ files created. /tabler Claude Code skill ready for use.
Resume file: .planning/phases/04-claude-code-skill/04-01-SUMMARY.md
Next action: Execute Phase 4 Plan 02 — create CLAUDE.md auto-activation hub
