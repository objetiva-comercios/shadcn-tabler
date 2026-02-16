# Requirements: shadcn-tabler

**Defined:** 2026-02-16
**Core Value:** Every shadcn component must look indistinguishable from a native Tabler component while retaining full shadcn functionality and API.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Foundation

- [ ] **FOUN-01**: CSS variable system maps Tabler design tokens to shadcn CSS variables (colors, typography, spacing, borders, shadows)
- [ ] **FOUN-02**: Tailwind CSS v4 `@theme` directive configures all Tabler design tokens as theme values
- [ ] **FOUN-03**: Next.js 15 project scaffold with App Router, TypeScript, and shadcn/ui installed
- [ ] **FOUN-04**: Design tokens extracted from Tabler source (colors, fonts, spacing, borders, shadows, border-radius)

### Component Transformation

- [ ] **COMP-01**: All 59 shadcn/ui components transformed with Tabler visual aesthetic
- [ ] **COMP-02**: Component-level transformation rules documented for each component (CSS changes, class overrides)
- [ ] **COMP-03**: Variant preservation — all shadcn size/state variants (sm/md/lg, default/destructive/outline) styled with Tabler aesthetic
- [ ] **COMP-04**: Accessibility preserved — keyboard navigation, screen reader support, ARIA attributes intact after transformation
- [ ] **COMP-05**: Prop forwarding maintained — all original shadcn component props work after transformation
- [ ] **COMP-06**: Visual fidelity validated — transformed components visually match Tabler equivalents

### Tooling — Skill

- [ ] **SKIL-01**: Claude Code Skill (.md) with behavioral directives for Tabler-styled shadcn implementation
- [ ] **SKIL-02**: CLAUDE.md with project-level directives for using Tabler aesthetic with shadcn
- [ ] **SKIL-03**: Progressive disclosure structure (metadata + instructions + references/)
- [ ] **SKIL-04**: Skill references MCP server tools and resources for component data queries

### Tooling — MCP Server

- [ ] **MCP-01**: MCP Server exposes `transform-component` tool for applying Tabler aesthetic to shadcn components
- [ ] **MCP-02**: MCP Server exposes `query-aesthetic` tool for returning Tabler design values per component
- [ ] **MCP-03**: MCP Server exposes `map-tokens` tool for converting Tabler variables to Tailwind classes
- [ ] **MCP-04**: MCP Server exposes component schema resources (read-only data per component)
- [ ] **MCP-05**: MCP Server exposes token mapping resources (design token mappings by category)

### Differentiators

- [ ] **DIFF-01**: Visual diff comparison tool — side-by-side before/after proving transformation accuracy
- [ ] **DIFF-02**: Automated component migration — one-click transformation of entire shadcn project
- [ ] **DIFF-03**: Component mapping documentation auto-generated for all 59 components

### Demo Admin

- [ ] **DEMO-01**: Next.js admin dashboard with sidebar navigation, navbar, breadcrumbs, header layout
- [ ] **DEMO-02**: Data tables with sorting, filtering, pagination using transformed Table component
- [ ] **DEMO-03**: Forms with inputs, selects, textareas, checkboxes, switches using transformed form components
- [ ] **DEMO-04**: Cards and stat widgets displaying metrics using transformed Card, Badge, Alert components
- [ ] **DEMO-05**: Theme switcher (light/dark mode toggle) demonstrating both theme variants
- [ ] **DEMO-06**: Dashboard overview page combining navigation, stats, tables, and forms

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Charts & Visualization

- **VIZ-01**: Chart components (bar, line, pie) with Tabler aesthetic
- **VIZ-02**: Advanced data visualization dashboard

### Advanced Features

- **ADV-01**: Live theme preview (real-time design token editing)
- **ADV-02**: Custom color scheme generator
- **ADV-03**: Performance benchmarking suite
- **ADV-04**: Multi-framework support (Base UI variant)
- **ADV-05**: Rollback capability for transformations

## Out of Scope

| Feature | Reason |
|---------|--------|
| Modifying shadcn component API or props | Only visual transformation, not functional changes |
| Creating new components not in shadcn | Only restyling existing shadcn components |
| Backend/API for demo admin | Static/mock data only |
| Mobile app | Web only |
| Bootstrap/Tabler CSS loaded alongside Tailwind | CSS isolation — never mix frameworks |
| Real-time collaboration features in demo | Demo is showcase, not production app |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUN-01 | Phase 1 | Pending |
| FOUN-02 | Phase 1 | Pending |
| FOUN-03 | Phase 1 | Pending |
| FOUN-04 | Phase 1 | Pending |
| COMP-01 | Phase 2, Phase 5 | Pending |
| COMP-02 | Phase 2, Phase 5 | Pending |
| COMP-03 | Phase 2 | Pending |
| COMP-04 | Phase 2 | Pending |
| COMP-05 | Phase 2 | Pending |
| COMP-06 | Phase 2 | Pending |
| SKIL-01 | Phase 4 | Pending |
| SKIL-02 | Phase 4 | Pending |
| SKIL-03 | Phase 4 | Pending |
| SKIL-04 | Phase 4 | Pending |
| MCP-01 | Phase 3 | Pending |
| MCP-02 | Phase 3 | Pending |
| MCP-03 | Phase 3 | Pending |
| MCP-04 | Phase 3 | Pending |
| MCP-05 | Phase 3 | Pending |
| DIFF-01 | Phase 6 | Pending |
| DIFF-02 | Phase 6 | Pending |
| DIFF-03 | Phase 6 | Pending |
| DEMO-01 | Phase 7 | Pending |
| DEMO-02 | Phase 7 | Pending |
| DEMO-03 | Phase 7 | Pending |
| DEMO-04 | Phase 7 | Pending |
| DEMO-05 | Phase 7 | Pending |
| DEMO-06 | Phase 7 | Pending |

**Coverage:**
- v1 requirements: 28 total
- Mapped to phases: 28
- Unmapped: 0

**Notes:**
- COMP-01 and COMP-02 span two phases: Phase 2 (top 10 components) and Phase 5 (remaining 49 components)
- All other requirements map to exactly one phase

---
*Requirements defined: 2026-02-16*
*Last updated: 2026-02-16 after roadmap creation*
