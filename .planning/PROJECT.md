# shadcn-tabler

## What This Is

A complete toolkit for transforming all 59 shadcn/ui components to match Tabler UI's visual aesthetic. Includes a Claude Code Skill (behavioral directives), an MCP Server (3 automated transformation tools + 65 resources), a CLI toolkit (migrate, docs, visual diff), and a polished Next.js admin dashboard demo. Built for developers who want shadcn's composability with Tabler's polished admin look.

## Core Value

Every shadcn component must look indistinguishable from a native Tabler component — same colors, typography, spacing, borders, and shadows — while retaining full shadcn functionality and API.

## Requirements

### Validated

- ✓ CSS/Tailwind theme that maps Tabler's design tokens to shadcn's CSS variables — v1.0
- ✓ All 59 shadcn components transformed with full Tabler look & feel — v1.0
- ✓ Claude Code Skill that provides Tabler aesthetic directives for every shadcn component — v1.0
- ✓ MCP Server that exposes tools for transforming shadcn components to Tabler style — v1.0
- ✓ CLAUDE.md with behavioral directives for Tabler-styled shadcn implementation — v1.0
- ✓ Demo Next.js admin panel with navigation/layout, tables/forms, cards/stats, charts/dashboard — v1.0
- ✓ CLI toolkit: automated migration, component docs, visual diff comparison — v1.0

### Active

(None — all v1.0 requirements shipped. Define next milestone for new work.)

### Out of Scope

- Modifying shadcn's component API or props — only visual transformation
- Creating new components that don't exist in shadcn — only restyling existing ones
- Backend/API for the demo admin — static/mock data only
- Mobile app — web only
- Bootstrap/Tabler CSS loaded alongside Tailwind — CSS isolation, never mix frameworks
- Real-time collaboration features in demo — showcase only

## Context

Shipped v1.0 with ~19,925 LOC across 269 files.
Tech stack: Next.js 16, shadcn/ui, Tailwind CSS v4, TypeScript, Radix UI.
3-layer CSS variable system: Tabler primitives → semantic tokens → shadcn aliases.
141 Playwright visual regression baselines across 3 viewports (desktop, tablet, mobile).

**Source libraries:**
- shadcn/ui (https://ui.shadcn.com/) — Radix-based React component library with Tailwind CSS
- Tabler (https://docs.tabler.io/) — Bootstrap-based admin dashboard UI kit

**Key challenge (solved):** shadcn uses Tailwind CSS with CSS custom properties; Tabler uses Bootstrap with its own design system. Bridged via 3-layer CSS variable mapping at the theme level.

**Available MCP Servers (MANDATORY — use in every interaction):**
- shadcn MCP Server — component queries, examples, install commands
- Context7 MCP Server — up-to-date library documentation
- Tailwind MCP Server — CSS utilities, color palettes, style conversion

**Available Skills (MANDATORY — use when relevant):**
- frontend-design — UI design quality
- web-artifacts-builder — multi-component artifacts
- canvas-design — visual design
- theme-factory — theme application and generation

## Constraints

- **Tools**: MCP servers (shadcn, context7, tailwind) and skills (frontend-design, web-artifacts-builder, canvas-design, theme-factory) MUST be used in every interaction — non-negotiable
- **Stack**: Next.js App Router + shadcn/ui for the demo admin
- **Aesthetic fidelity**: Must be identical to Tabler, not just "inspired by" — colors, typography, spacing, borders, shadows all must match
- **Component coverage**: ALL shadcn components, not a subset
- **Compatibility**: Must work with shadcn's standard installation and update process

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Both Skill + MCP Server | User wants directives (skill) AND automated tools (MCP server) | ✓ Good — complementary: skill guides workflow, MCP provides data |
| Next.js App Router for demo | User preference, aligns with shadcn's recommended setup | ✓ Good — Next.js 16 with App Router worked seamlessly |
| Full Tabler aesthetic (not partial) | User explicitly wants identical look, all visual properties | ✓ Good — 3-layer CSS variable system achieves pixel-level fidelity |
| All shadcn components covered | User wants complete coverage, not a subset | ✓ Good — 59/59 components transformed with documented rules |
| YOLO mode | User requested maximum speed, auto-approve execution | ✓ Good — 23 plans completed in 3 days |
| Tailwind v4 @theme inline | CSS-first approach vs v3's JavaScript config | ✓ Good — cleaner but requires inlined shadow values (no var() refs) |
| 3-layer CSS variable system | Tabler primitives → semantic → shadcn aliases | ✓ Good — clean separation, easy to maintain |
| TanStack Table for data tables | Full-featured table with sorting, filtering, pagination | ✓ Good — composable with shadcn Table components |
| Commander.js for CLI | Standard Node.js CLI framework | ✓ Good — clean subcommand structure (migrate, docs, diff) |

---
*Last updated: 2026-02-20 after v1.0 milestone*
