# Roadmap: shadcn-tabler

## Overview

Transform all shadcn/ui components to match Tabler UI's visual aesthetic through a systematic journey: establish the CSS theming foundation that bridges Tailwind and Bootstrap design systems, validate the approach with the top 10 most-used components, build automation tooling (MCP Server and Claude Code Skill), complete coverage of all 59 components, add differentiating features like visual comparison and automated migration, and prove it all works with a polished Next.js admin dashboard demo.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Foundation & CSS Theming** - Next.js scaffold and 3-layer CSS variable system bridging Tabler to shadcn
- [x] **Phase 2: Core Component Transformation** - Top 10 most-used shadcn components with Tabler aesthetic (completed 2026-02-17)
- [x] **Phase 3: MCP Server Implementation** - Automated transformation tools and component data resources (completed 2026-02-17)
- [ ] **Phase 4: Claude Code Skill** - Behavioral directives for Tabler-styled shadcn implementation
- [x] **Phase 5: Complete Component Coverage** - Transform remaining 49 shadcn components (completed 2026-02-18)
- [ ] **Phase 6: Differentiators & Automation** - Visual diff tool, automated migration, component mapping docs
- [ ] **Phase 7: Demo Admin Dashboard** - Next.js admin with navigation, tables, forms, stats, theme switcher

## Phase Details

### Phase 1: Foundation & CSS Theming
**Goal**: Establish the critical CSS theming layer that maps Tabler design tokens to shadcn CSS variables, enabling all future component transformations
**Depends on**: Nothing (first phase)
**Requirements**: FOUN-01, FOUN-02, FOUN-03, FOUN-04
**Success Criteria** (what must be TRUE):
  1. Next.js 15 project with App Router, TypeScript, and shadcn/ui installed and working
  2. All Tabler design tokens (colors, typography, spacing, borders, shadows, border-radius) extracted from source and documented
  3. 3-layer CSS variable system in globals.css maps Tabler primitives -> semantic meanings -> shadcn aliases
  4. Theme switcher successfully toggles between light and dark modes without FOUC or visual glitches
  5. Developer can reference complete token mapping table showing exact Tabler -> shadcn variable mappings
**Plans**: 3 plans

Plans:
- [ ] 01-01-PLAN.md — Next.js 15 scaffold with shadcn/ui, Inter font, and all dependencies
- [ ] 01-02-PLAN.md — Tabler token extraction and 3-layer CSS variable system with Tailwind v4 @theme
- [ ] 01-03-PLAN.md — Theme switching (light/dark), demo page, and token mapping documentation

### Phase 2: Core Component Transformation
**Goal**: Validate CSS theming layer with the 10 most-used admin components, establishing transformation patterns for remaining work
**Depends on**: Phase 1
**Requirements**: COMP-01 (partial - 10/59), COMP-02 (partial - 10 components), COMP-03, COMP-04, COMP-05, COMP-06
**Success Criteria** (what must be TRUE):
  1. Button, Input, Textarea, Card, Badge, Alert, Table, Dialog, Select, and Dropdown Menu visually match Tabler equivalents
  2. All size/state variants (sm/md/lg, default/destructive/outline) work with Tabler aesthetic
  3. Keyboard navigation, screen reader support, and ARIA attributes work correctly in all transformed components
  4. All original shadcn component props forward correctly and maintain expected behavior
  5. Component-level transformation rules documented for each of the 10 components with before/after examples
**Plans**: 3 plans

Plans:
- [ ] 02-01-PLAN.md — Transform 5 existing components (Button, Input, Card, Badge, Alert) + add/transform Textarea
- [ ] 02-02-PLAN.md — Add/transform Table, Dialog, Select, Dropdown Menu + comprehensive demo page
- [ ] 02-03-PLAN.md — Gap closure: add rounded-sm to table-container div in table.tsx

### Phase 3: MCP Server Implementation
**Goal**: Build MCP Server exposing automated transformation tools and component data resources to accelerate remaining component work
**Depends on**: Phase 1
**Requirements**: MCP-01, MCP-02, MCP-03, MCP-04, MCP-05
**Success Criteria** (what must be TRUE):
  1. MCP Server responds to transform-component, query-aesthetic, and map-tokens tool invocations with valid results
  2. Component schema resources return structured data for any shadcn component
  3. Token mapping resources return Tabler design values by category (colors, typography, spacing, etc.)
  4. All tool inputs validated with Zod schemas preventing invalid requests
  5. Developer can query component data and invoke transformations via Claude Code with MCP integration
**Plans**: 3 plans

Plans:
- [ ] 03-01-PLAN.md — MCP server package scaffold, entry point, 3 tools, 2 resources, data loader, transformer
- [ ] 03-02-PLAN.md — 59 component JSON data files and 6 token category JSON data files
- [ ] 03-03-PLAN.md — npm install, TypeScript build, .mcp.json integration, end-to-end verification

### Phase 4: Claude Code Skill
**Goal**: Provide behavioral directives that guide Claude through Tabler transformations using the token system and MCP tools
**Depends on**: Phase 1, Phase 3
**Requirements**: SKIL-01, SKIL-02, SKIL-03, SKIL-04
**Success Criteria** (what must be TRUE):
  1. SKILL.md with YAML frontmatter loads successfully in Claude Code and triggers on relevant invocations
  2. Progressive disclosure structure keeps core instructions under 300 lines with references/ for detailed docs
  3. Skill references MCP server tools and successfully queries component data during transformations
  4. CLAUDE.md provides project-level directives that work alongside skill for Tabler aesthetic implementation
  5. Developer can invoke skill to transform a shadcn component and receive accurate Tabler-styled result
**Plans**: 3 plans

Plans:
- [ ] 04-01-PLAN.md — SKILL.md with YAML frontmatter and transformation workflow + references/ directory
- [ ] 04-02-PLAN.md — CLAUDE.md auto-activation hub and end-to-end skill verification
- [ ] 04-03-PLAN.md — Gap closure: add map-tokens MCP tool references to SKILL.md, CLAUDE.md, and token-mapping.md

### Phase 5: Complete Component Coverage
**Goal**: Transform all remaining 49 shadcn components using established patterns, MCP tools, and Skill guidance for complete coverage
**Depends on**: Phase 2, Phase 3, Phase 4
**Requirements**: COMP-01 (complete - remaining 49/59), COMP-02 (complete - remaining 49)
**Success Criteria** (what must be TRUE):
  1. All 59 shadcn/ui components transformed and visually matching Tabler equivalents
  2. Component-level transformation rules documented for all 59 components
  3. Visual regression testing setup catches unintended changes
  4. Mobile responsiveness validated at Tabler's breakpoints for all components
  5. Developer can browse complete transformation rule set covering every shadcn component
**Plans**: 5 plans

Plans:
- [ ] 05-01-PLAN.md — Install all 36 remaining shadcn components + create form.json MCP entry
- [ ] 05-02-PLAN.md — Transform 18 form control and navigation components (batch 1)
- [ ] 05-03-PLAN.md — Transform 18 overlay, layout, and utility components (batch 2)
- [ ] 05-04-PLAN.md — Promote all 49 INFERRED MCP entries to CONFIRMED + update documentation
- [ ] 05-05-PLAN.md — Playwright visual regression testing + mobile responsiveness validation

### Phase 6: Differentiators & Automation
**Goal**: Add competitive differentiators - visual diff comparison, automated migration, and auto-generated component mapping docs
**Depends on**: Phase 5
**Requirements**: DIFF-01, DIFF-02, DIFF-03
**Success Criteria** (what must be TRUE):
  1. Visual diff tool generates side-by-side before/after comparisons proving transformation accuracy
  2. Automated component migration tool transforms entire shadcn project with one command
  3. Component mapping documentation auto-generated for all 59 components with transformation logic and examples
  4. Developer can run visual diff on any component and see Tabler transformation accuracy
  5. Developer can point migration tool at existing shadcn project and get fully transformed components
**Plans**: 3 plans

Plans:
- [ ] 06-01-PLAN.md — CLI package scaffold + migrate subcommand (Commander.js, bundled JSON data, class replacement, CSS injection)
- [ ] 06-02-PLAN.md — Docs subcommand (auto-generate 60 markdown files from bundled component JSON data)
- [ ] 06-03-PLAN.md — Visual diff subcommand (vanilla showcase rendering, Playwright screenshots, pixelmatch, HTML report)

### Phase 7: Demo Admin Dashboard
**Goal**: Prove the complete toolkit works with a polished Next.js admin dashboard showcasing all transformed components in realistic context
**Depends on**: Phase 5, Phase 6
**Requirements**: DEMO-01, DEMO-02, DEMO-03, DEMO-04, DEMO-05, DEMO-06
**Success Criteria** (what must be TRUE):
  1. Admin dashboard with sidebar navigation, navbar, breadcrumbs, and header layout works smoothly
  2. Data tables display with sorting, filtering, and pagination using transformed Table component
  3. Forms with all input types (inputs, selects, textareas, checkboxes, switches) work correctly
  4. Cards and stat widgets display metrics using transformed Card, Badge, and Alert components
  5. Theme switcher toggles between light and dark modes throughout the entire dashboard
  6. Dashboard overview page combines navigation, stats, tables, and forms showing realistic admin use case
**Plans**: 3 plans

Plans:
- [ ] 07-01-PLAN.md — Dashboard layout shell (sidebar, navbar, breadcrumbs), mock data, overview page with stat cards, charts, alert banner
- [ ] 07-02-PLAN.md — Customers page with TanStack Table (sorting, filtering, pagination, row selection) + revenue page with charts
- [ ] 07-03-PLAN.md — Settings page with React Hook Form + Zod validated forms + end-to-end verification checkpoint

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & CSS Theming | 0/3 | Planned | - |
| 2. Core Component Transformation | 0/2 | Complete    | 2026-02-17 |
| 3. MCP Server Implementation | 0/3 | Complete    | 2026-02-17 |
| 4. Claude Code Skill | 0/2 | Not started | - |
| 5. Complete Component Coverage | 0/5 | Complete    | 2026-02-18 |
| 6. Differentiators & Automation | 0/3 | Planned | - |
| 7. Demo Admin Dashboard | 0/3 | Not started | - |
