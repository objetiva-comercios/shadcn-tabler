# shadcn-tabler

## What This Is

A toolkit that transforms all shadcn/ui components to match the visual aesthetic of Tabler UI. Consists of a Claude Code Skill (behavioral directives), an MCP Server (automated transformation tools), and a demo Next.js admin panel that proves the concept works. Built for developers who want shadcn's composability with Tabler's polished admin look.

## Core Value

Every shadcn component must look indistinguishable from a native Tabler component — same colors, typography, spacing, borders, and shadows — while retaining full shadcn functionality and API.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Claude Code Skill that provides Tabler aesthetic directives for every shadcn component
- [ ] MCP Server that exposes tools for transforming shadcn components to Tabler style
- [ ] CLAUDE.md with behavioral directives for Tabler-styled shadcn implementation
- [ ] CSS/Tailwind theme that maps Tabler's design tokens to shadcn's CSS variables
- [ ] All shadcn components transformed with full Tabler look & feel (colors, paleta, tipografía, spacing, bordes, sombras)
- [ ] Demo Next.js admin panel with: navigation/layout, tables/forms, cards/stats, charts/dashboard
- [ ] Documentation on how to use the skill and MCP server together

### Out of Scope

- Modifying shadcn's component API or props — only visual transformation
- Creating new components that don't exist in shadcn — only restyling existing ones
- Backend/API for the demo admin — static/mock data only
- Mobile app — web only

## Context

**Source libraries:**
- shadcn/ui (https://ui.shadcn.com/) — Radix-based React component library with Tailwind CSS
- Tabler (https://docs.tabler.io/) — Bootstrap-based admin dashboard UI kit

**Key challenge:** shadcn uses Tailwind CSS with CSS custom properties; Tabler uses Bootstrap with its own design system. The transformation must bridge these two systems at the CSS variable and utility class level.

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

- **Tools**: MCP servers (shadcn, context7, tailwind) and skills (frontend-design, web-artifacts-builder, canvas-design, theme-factory) MUST be used in every interaction — this is non-negotiable, the user has explicitly required permanent use
- **Stack**: Next.js App Router + shadcn/ui for the demo admin
- **Aesthetic fidelity**: Must be identical to Tabler, not just "inspired by" — colors, typography, spacing, borders, shadows all must match
- **Component coverage**: ALL shadcn components, not a subset
- **Compatibility**: Must work with shadcn's standard installation and update process

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Both Skill + MCP Server | User wants directives (skill) AND automated tools (MCP server) | — Pending |
| Next.js App Router for demo | User preference, aligns with shadcn's recommended setup | — Pending |
| Full Tabler aesthetic (not partial) | User explicitly wants identical look, all visual properties | — Pending |
| All shadcn components covered | User wants complete coverage, not a subset | — Pending |
| YOLO mode | User requested maximum speed, auto-approve execution | — Pending |

---
*Last updated: 2026-02-16 after initialization*
