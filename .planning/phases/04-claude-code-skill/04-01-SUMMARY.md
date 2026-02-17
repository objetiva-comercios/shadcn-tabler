---
phase: 04-claude-code-skill
plan: 01
subsystem: ui
tags: [claude-code, skill, shadcn, tabler, mcp, behavioral-directive, progressive-disclosure]

# Dependency graph
requires:
  - phase: 03-mcp-server
    provides: shadcn-tabler-mcp server with query-aesthetic, transform-component, map-tokens tools and 59-component dataset
  - phase: 02-core-component-transformation
    provides: Phase 2 established transformation patterns (border-radius, height, shadow, background rules)
  - phase: 01-theming-layer
    provides: 3-layer CSS variable system mapping Tabler tokens to shadcn aliases
provides:
  - SKILL.md behavioral directive creating /tabler Claude Code slash command
  - MCP-first transformation workflow with mandatory query-aesthetic + transform-component calls
  - references/token-mapping.md with curated Tabler→shadcn token tables (radius, shadows, spacing, typography, colors)
  - references/transformation-patterns.md with Phase 2 confirmed per-component changes for 10 core components
  - references/universal-patterns.md with fallback rules for unknown/inferred components and MCP-unavailable scenarios
affects: [04-claude-code-skill]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "SKILL.md + references/ progressive disclosure: core instructions in <300 line file, detailed reference tables in separate on-demand files"
    - "MCP-first workflow: always call query-aesthetic + transform-component before any transformation, never rely on training-data knowledge"
    - "Graceful degradation: CONFIRMED (use exact rules) → INFERRED (MCP guidance + universal patterns) → unavailable (universal patterns only)"

key-files:
  created:
    - .claude/skills/tabler/SKILL.md
    - .claude/skills/tabler/references/token-mapping.md
    - .claude/skills/tabler/references/transformation-patterns.md
    - .claude/skills/tabler/references/universal-patterns.md
  modified: []

key-decisions:
  - "SKILL.md kept to 147 lines (well under 300 limit) by moving all token tables and component examples to references/ directory"
  - "MCP calls declared MANDATORY in SKILL.md with explicit CRITICAL warning — no exceptions for simple components"
  - "Batch mode triggered by natural language phrases (transform all components, apply Tabler to all, batch transform) — no CLI flag needed"
  - "Universal patterns use rounded-xl → rounded-md (not rounded-sm) as universal fallback, reserving rounded-sm for confirmed interactive elements"
  - "Dark mode: NEVER add dark: prefixes — CSS variable system handles it entirely; explicit prohibition in SKILL.md and universal-patterns.md"

requirements-completed: [SKIL-01, SKIL-03, SKIL-04]

# Metrics
duration: 3min
completed: 2026-02-17
---

# Phase 4 Plan 01: Claude Code Skill — SKILL.md and references/ Summary

**MCP-first /tabler Claude Code skill with YAML frontmatter, 5-step transformation workflow, and 3 progressive-disclosure reference files covering token mapping, Phase 2 confirmed patterns, and universal fallback rules**

## Performance

- **Duration:** 3 min
- **Started:** 2026-02-17T23:38:57Z
- **Completed:** 2026-02-17T23:42:12Z
- **Tasks:** 2
- **Files modified:** 4 created

## Accomplishments

- Created SKILL.md at 147 lines (300-line budget; 51% headroom) with valid YAML frontmatter creating `/tabler` slash command
- Defined MCP-first workflow: prerequisites check → query-aesthetic (MANDATORY) → transform-component (MANDATORY) → write → summarize → verify
- Covered all 5 edge cases: unknown component, already-transformed, missing theme layer, MCP unavailable, dark mode
- Built batch mode detection via natural-language trigger phrases with Glob-based component discovery
- Extracted curated token tables from `lib/tokens/mapping-table.md` into `references/token-mapping.md` (border radius, shadows, spacing, typography, colors)
- Documented all 10 Phase 2 confirmed components in `references/transformation-patterns.md` with exact class changes
- Built fallback ruleset in `references/universal-patterns.md` with explicit "What to NEVER Change" section

## Task Commits

Each task was committed atomically:

1. **Task 1: Create SKILL.md with YAML frontmatter and transformation workflow** - `0c71eee` (feat)
2. **Task 2: Create references/ directory with token mapping and transformation patterns** - `1a61bbf` (feat)

## Files Created/Modified

- `.claude/skills/tabler/SKILL.md` — Core behavioral directive (147 lines); YAML frontmatter with name/description/allowed-tools; prerequisites check; MCP-first workflow; edge cases; batch mode; references
- `.claude/skills/tabler/references/token-mapping.md` — Curated Tabler→shadcn token tables: border radius (5 entries), shadows (9 entries), spacing (9 entries), typography (key entries), colors (primary/status/surfaces), dark mode note
- `.claude/skills/tabler/references/transformation-patterns.md` — Phase 2 confirmed per-component changes for Button, Input, Card, Badge, Alert, Textarea, Table, Dialog, Select, Dropdown Menu
- `.claude/skills/tabler/references/universal-patterns.md` — Fallback rules for border radius, heights, shadows, backgrounds, padding/spacing, typography; explicit prohibition list for what never to change

## Decisions Made

- SKILL.md kept to 147 lines by moving all detail to `references/` — the progressive disclosure pattern ensures Claude only loads what it needs
- MCP calls declared MANDATORY with CRITICAL warning — the locked decision from Phase 4 research is zero exceptions
- Universal fallback for unknown `rounded-xl` is `rounded-md` (not `rounded-sm`) because only confirmed interactive elements get 4px; unknown components default to safer 6px
- Batch mode uses natural language detection, not a CLI flag — simpler UX, no argument parsing needed
- `references/universal-patterns.md` includes explicit "What to NEVER Change" section — prevents accidental CSS variable, accessibility, or dark: prefix mutations

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None - all files created cleanly. No TypeScript compilation needed (documentation-only phase).

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- `/tabler` Claude Code skill is ready for use in any shadcn/ui project
- Skill references MCP server tools that are already operational (Phase 3 complete)
- Plan 02 will create CLAUDE.md auto-activation hub to complete the Claude Code skill layer
- No blockers

---
*Phase: 04-claude-code-skill*
*Completed: 2026-02-17*
