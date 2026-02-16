# Project Research Summary

**Project:** shadcn-to-Tabler Transformation Toolkit
**Domain:** Component theming/transformation toolkit
**Researched:** 2026-02-16
**Confidence:** MEDIUM-HIGH

## Executive Summary

This project creates a toolkit that transforms shadcn/ui components (React + Radix UI + Tailwind CSS) to match Tabler UI's visual aesthetic (Bootstrap 5-based design system). The expert approach uses a multi-layer CSS variable mapping system that bridges incompatible design systems: Tailwind's utility-first framework and Bootstrap's semantic token structure. The toolkit consists of three integrated deliverables: a Claude Code Skill that guides transformation implementation, an MCP Server providing automated transformation tools, and a Next.js demo admin dashboard proving all components work with Tabler aesthetics.

The recommended architecture uses a **bridge pattern** with three CSS variable layers: primitive tokens (Tabler's actual values in OKLCH), semantic mappings (design intent like `--color-interactive`), and shadcn aliases (the contract shadcn components expect like `--primary`). This separation allows shadcn's component API and Tabler's aesthetics to vary independently, enabling theme switching and future updates without breaking transformations. The critical technical foundation is Tailwind CSS v4's `@theme` directive, which makes design token mapping significantly easier than v3's JavaScript configuration.

The primary risks are CSS specificity conflicts (Bootstrap vs Tailwind), breaking Radix UI's built-in accessibility during transformation, and dark/light mode mechanism conflicts. These are mitigated by enforcing complete CSS isolation (never loading both frameworks simultaneously), establishing CSS variable naming conventions upfront before any component work, and implementing keyboard/screen reader testing for every transformed component. Success requires starting with the CSS theming layer foundation—nothing else can proceed without knowing the exact token mapping structure.

## Key Findings

### Recommended Stack

The production-ready stack for 2026 combines Next.js 15.1+ with App Router (React 19, TypeScript 5.9, Node.js 22.x LTS) for the meta-framework, Tailwind CSS v4 with shadcn/ui for the component layer, and official Anthropic tooling for Claude integration (@modelcontextprotocol/sdk 1.26.0 + Zod 4.3.6 for MCP, SKILL.md format for behavioral directives).

**Core technologies:**
- **Next.js 15.1+ with App Router**: Production-ready SSR/SSG with React 19 support and optimal shadcn/ui integration—essential for realistic admin dashboard demo
- **Tailwind CSS v4**: CSS-first `@theme` directive makes design token mapping dramatically easier than v3's JavaScript config; 5x faster builds, stable as of Jan 2025
- **shadcn/ui (copy-paste components)**: Full source control enables complete Tabler transformation; built on Radix UI primitives providing accessibility, keyboard navigation, and focus management
- **@modelcontextprotocol/sdk 1.26.0**: Official Anthropic TypeScript SDK for MCP servers; production-ready v1.x gets 6-month support after v2 ships (expected Q1-Q2 2026)
- **PostCSS Custom Properties**: Enables automated CSS variable transformation from Tabler's Bootstrap 5.3 variables to Tailwind v4 tokens
- **Tabler Icons 3.36.1**: 5,900+ MIT-licensed icons maintaining visual consistency with Tabler UI design system
- **Zod 4.3.6**: Runtime validation with TypeScript type inference; required peer dependency for MCP SDK schemas

**Key decision:** Tailwind v4's `@theme` directive is the critical enabler. The CSS-first approach (vs v3's JS config) makes Tabler→shadcn variable mapping tractable and enables inspecting design tokens directly in browser DevTools.

**Confidence note:** HIGH for individual technology choices (all verified via official docs). MEDIUM for design token transformation pipeline—while PostCSS plugin approach is verified, no prior art exists for automated Tailwind→Bootstrap conversion; this requires custom implementation with phase-specific research.

### Expected Features

**Must have (table stakes):**
- **Complete shadcn/ui coverage**: All 59 official components transformed or toolkit is incomplete (Accordion through Typography, verified from official docs)
- **Exact Tabler visual fidelity**: Components must be visually indistinguishable from Tabler—pixel-perfect color, typography, spacing, borders, shadows, border-radius matching
- **CSS variable extraction**: Complete Tabler design system as CSS custom properties with `--tblr-` prefix for runtime theming
- **Component-level transformation rules**: 59 component-specific mappings with before/after examples
- **MCP Server with transformation tools**: Automated transformation via MCP protocol (tools for actions, resources for read-only data, prompts for templates)
- **Demo admin dashboard**: Essential for realistic showcase—needs data visualization (charts, tables), user management UI, layout options, interactive widgets
- **Dark mode support**: Both light and dark theme variants required; Tabler supports this, transformation must preserve capability
- **SKILL.md + CLAUDE.md**: Behavioral directives following Anthropic conventions (YAML frontmatter, max 150 lines, concise instructions)

**Should have (competitive differentiators):**
- **Visual diff comparison tool**: Side-by-side before/after proving transformation accuracy via MCP tool generating comparison screenshots
- **Automated component migration**: One-click transformation of entire shadcn project with codemod-style automation
- **Design token extractor**: Parses Tabler SCSS, outputs JSON/TypeScript tokens (colors, typography, spacing, shadows, borders)
- **Component mapping documentation**: Auto-generated markdown showing transformation logic, CSS changes, visual examples for all 59 components
- **Incremental transformation**: Transform components selectively rather than all-at-once for gradual migration
- **Variant preservation**: Maintain shadcn size/state variants (sm/md/lg, default/destructive/outline) while applying Tabler aesthetic
- **TypeScript type safety**: Full TypeScript support for transformed components preserving shadcn's types

**Defer (v2+):**
- **Live theme preview**: Complex; static comparison sufficient for MVP
- **Custom color scheme generator**: Advanced feature; Tabler defaults sufficient initially
- **Performance benchmarking**: Optimization after core functionality proven
- **Multi-framework support**: Start with Radix UI (more popular); add Base UI variant later
- **Rollback capability**: Users can use git for version control initially

**Feature priorities by usage:** Admin dashboards universally need Button, Input, Select, Table, Card, Badge, Alert, Dialog, Dropdown Menu, Pagination (90%+ usage). Focus MVP on "Most Critical" tier (10 components) before comprehensive coverage.

### Architecture Approach

The toolkit uses a **multi-layer adapter architecture** bridging incompatible design systems through progressive disclosure and transformation layers. Three CSS variable layers translate Tabler to shadcn: Layer 1 primitives define Tabler's actual values (`--tabler-primary-500: oklch(56% 0.2 250)`), Layer 2 semantics define usage intent (`--color-interactive: var(--tabler-primary-500)`), and Layer 3 aliases fulfill shadcn's contract (`--primary: var(--color-interactive)`). Only Layer 3 changes for themes, enabling dark mode without redefining primitives. This implements the **Bridge Pattern**—separating abstraction (shadcn API) from implementation (Tabler aesthetics) so both can vary independently.

**Major components:**
1. **CSS Theming Layer (globals.css)** — Core foundation providing 3-layer variable mapping; consumed by all components, referenced by Skill and MCP; defines Tabler primitives → semantic mappings → shadcn aliases
2. **Claude Code Skill (.claude/skills/)** — Behavioral directives for transformation implementation; uses progressive disclosure (metadata always loaded, instructions loaded when skill invoked, references/ only when needed); communicates with MCP for data queries
3. **MCP Server** — Automated transformation tools and data access; provides tools (transform-component, query-aesthetic, map-tokens), resources (component schemas, token mappings, transformation rules), prompts (reusable templates); uses adapter pattern to retrofit Bootstrap semantics onto Tailwind utilities
4. **Next.js Demo App (app/)** — Proof-of-concept showcasing all transformed components; uses App Router with route groups for category organization (buttons, forms, tables, navigation); loads theming layer, provides realistic admin context

**Data flow:** Tabler Design System → Token Extraction → Primitive Tokens → Semantic Mapping → shadcn Aliases → shadcn Components → Demo. Developer requests flow through Claude Agent → Skill metadata check → Full load if relevant → MCP resources if data needed → Code generation using Skill instructions + MCP data.

**Critical path:** CSS Theming Layer must be completed first; nothing else can proceed without knowing the token mapping structure. MCP Server skeleton can be built in parallel with CSS layer (using mocks initially). Skill and MCP implementation depend on CSS layer completion. Demo app validates the full integration.

### Critical Pitfalls

1. **CSS Variable Naming Convention Confusion** — shadcn's implicit naming (where `--primary` = background, must add `-foreground` for text) contradicts developer expectations; leads to buttons with incorrect text colors and silent WCAG contrast failures. Prevention: Document exact Tabler→shadcn variable mapping upfront with reference table, never skip foreground colors, validate all pairings for 4.5:1 contrast ratio. Must resolve in Phase 1 (Foundation) before any component work.

2. **Hardcoding Design Values Instead of Using Tokens** — Developers bypass CSS variables with hardcoded Tailwind classes (`bg-blue-500` instead of `bg-primary`), disconnecting components from theme system. Prevention: Establish ESLint rules flagging hardcoded colors, enforce "token-first" policy, generate TypeScript types for allowed token values. Must enforce from Phase 1; all Phase 2 components must use tokens exclusively.

3. **CSS Specificity Conflicts Between Tailwind and Bootstrap** — Bootstrap's component classes override Tailwind utilities unpredictably depending on CSS load order (not guaranteed in modern bundlers). Prevention: Never load both frameworks simultaneously; use CSS cascade layers (`@layer`) for guaranteed order; namespace Tabler reference styles (`.tabler-ref`); isolate demo panels with shadow DOM or iframes. Critical for Phase 5 (Demo Panel) to prevent reference Tabler styles leaking into transformed components.

4. **Breaking Accessibility During Transformation** — Radix UI provides accessibility by default; wrapping to apply Tabler styling can break ARIA attributes, keyboard handlers, focus indicators. Prevention: Never override ARIA unless validated; test all components with keyboard-only navigation and screen readers (NVDA, JAWS, VoiceOver); always provide visible focus indicators; use automated testing (axe-core, Lighthouse). Must validate every component in Phase 2.

5. **Dark/Light Mode Color Scheme Conflicts** — shadcn uses `.dark` class, Tabler uses Bootstrap approach; different mechanisms cause FOUC, mixed themes, or ignored preferences. Prevention: Use single mechanism (`data-theme` on `<html>`), inject blocking script in `<head>` before first paint, map both token systems to same CSS variables, use `light-dark()` function. Must design in Phase 1; demo must showcase both modes without glitches in Phase 5.

6. **Prop Forwarding Omissions Breaking Component API** — Wrapper components that don't forward all props break features (disabled, aria-*, event handlers, refs). Prevention: Use TypeScript's `ComponentPropsWithoutRef<typeof Original>`, always forward refs with `React.forwardRef`, spread `{...props}` on root element. Every wrapped component in Phase 2 must forward props correctly.

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 0: Project Setup & Foundation Design
**Rationale:** Critical decisions must be made before any code—CSS isolation strategy, variable naming conventions, folder structure. The CSS Theming Layer is the critical path; nothing else can proceed without the exact token mapping structure being defined.

**Delivers:**
- Project scaffold (Next.js 15 + TypeScript + Tailwind v4)
- Folder structure (`components/ui/` raw shadcn, `components/tabler/` transformed, `components/blocks/` compositions)
- CSS isolation strategy documented (no mixing Bootstrap + Tailwind)
- ESLint + Prettier + TypeScript strict mode configuration
- Design token extraction from Tabler source (clone GitHub repo, parse `_variables.scss`)

**Addresses:**
- CSS specificity conflicts (Pitfall 3)
- Component layer separation (Pitfall 7)

**Avoids:**
- Starting component work before token system defined
- Mixing frameworks accidentally

**Research flag:** Standard setup, no additional research needed.

---

### Phase 1: CSS Theming Layer (Critical Path)
**Rationale:** This is the critical path blocking all other work. The 3-layer CSS variable mapping must be complete and validated before components, Skill, or MCP can be built. Establishes design system foundation that everything depends on.

**Delivers:**
- Complete 3-layer CSS variable system in `globals.css`
  - Layer 1: Tabler primitives (`--tabler-primary-500`, colors in OKLCH)
  - Layer 2: Semantic mappings (`--color-interactive`, `--color-surface`)
  - Layer 3: shadcn aliases (`--primary`, `--background`, `--foreground`)
- Dark mode support (both light/dark theme definitions)
- Theme-switching mechanism (`data-theme` attribute, blocking script in `<head>`)
- PostCSS configuration for CSS variable transformation
- Comprehensive token mapping reference table (Tabler ↔ shadcn)
- WCAG AA contrast validation for all color pairs (4.5:1 minimum)

**Addresses:**
- Exact Tabler visual fidelity (table stakes)
- Color system transformation (table stakes)
- Typography mapping (table stakes)
- Spacing system alignment (table stakes)
- Border and shadow systems (table stakes)
- Dark mode support (table stakes)

**Avoids:**
- CSS variable naming confusion (Pitfall 1) — explicit mapping table
- Hardcoding values (Pitfall 2) — token system enforced from start
- Missing foreground colors (Pitfall 8) — all pairs defined
- Dark/light mode conflicts (Pitfall 6) — single mechanism designed upfront

**Research flag:** **NEEDS RESEARCH** — No prior art for automated Tailwind→Bootstrap conversion. Requires deep dive into:
- Exact Tabler CSS variable names/values from source
- Bootstrap→Tailwind semantic mapping (`$primary` → `--color-primary`)
- PostCSS plugin configuration for variable replacement
- Potential conflicts between naming conventions

---

### Phase 2: Core Component Transformation (Top 10)
**Rationale:** Validate the CSS theming layer works with real components. Focus on "Most Critical" tier (90%+ admin usage) to maximize proof-of-concept value. Top 10 components enable early validation and provide foundation patterns for remaining 49.

**Delivers:**
- Transform 10 most-used shadcn components with Tabler aesthetic:
  1. Button (most fundamental)
  2. Input, Textarea (form foundation)
  3. Card (layout building block)
  4. Badge (common UI element)
  5. Alert (user feedback)
  6. Table (data display)
  7. Dialog (modal interactions)
  8. Select, Dropdown Menu (selections)
- Component-level transformation rules for these 10
- Accessibility validation (keyboard + screen reader testing)
- Prop forwarding verification
- Visual fidelity validation (side-by-side with Tabler reference)

**Addresses:**
- Complete shadcn/ui coverage (table stakes) — partial (10/59)
- Component-level transformation rules (table stakes) — for top 10

**Avoids:**
- Breaking accessibility (Pitfall 4) — test every component
- Prop forwarding omissions (Pitfall 5) — use TypeScript utility types
- Component layer mixing (Pitfall 7) — enforce folder structure
- Hardcoding values (Pitfall 2) — ESLint enforcement

**Uses:**
- CSS Theming Layer from Phase 1
- Tailwind v4 utilities
- Radix UI primitives (via shadcn)

**Research flag:** Standard component transformation, no additional research needed (patterns established in Phase 1).

---

### Phase 3: MCP Server Implementation
**Rationale:** Can be built in parallel with component work once CSS layer is complete. MCP provides automated transformation tools that accelerate remaining component development and enable the Skill to query structured data.

**Delivers:**
- MCP Server structure (@modelcontextprotocol/sdk + Zod)
- **Tools** (actions with side effects):
  - `transform-component` — Applies Tabler aesthetic to shadcn component
  - `query-aesthetic` — Returns Tabler design values for specific component/element
  - `map-tokens` — Converts Bootstrap variables to Tailwind classes
- **Resources** (read-only data):
  - `component-schema://[component]` — Component structure and props
  - `token-mapping://[category]` — Design token mappings
  - `transformation-rules://[pattern]` — Common patterns
- **Prompts** (reusable templates):
  - Component transformation template
- Zod schemas for tool input validation
- Security: input validation, path allowlisting, no shell execution with user input

**Addresses:**
- MCP Server with transformation tools (table stakes)
- Automated component migration (differentiator) — foundation for Phase 5
- Design token extractor (differentiator) — exposes token data

**Avoids:**
- Tool recursion loops (Pitfall 10) — atomic tools, dependency graph
- Security vulnerabilities (Pitfall 11) — validate/sanitize all inputs
- Tool-heavy server (Anti-pattern 4) — resources for data, tools for actions

**Uses:**
- CSS Theming Layer mappings (as resource data)
- Component schemas from Phase 2

**Research flag:** Standard MCP patterns, no additional research needed.

---

### Phase 4: Claude Code Skill Development
**Rationale:** Depends on CSS layer (references token mappings) and MCP server (queries for data). Skill provides behavioral directives that guide Claude through transformations using the token system and MCP tools.

**Delivers:**
- `SKILL.md` with YAML frontmatter (name, description, invocation triggers)
- Progressive disclosure structure:
  - Metadata (~100 words, always loaded)
  - Core instructions (<300 lines total, loaded when skill invoked)
  - `references/` directory (loaded only when needed):
    - `design-tokens.md` — Token mapping documentation
    - `components.md` — Component transformation patterns
    - `patterns.md` — Common implementation patterns
- `CLAUDE.md` behavioral directives (if needed for project-level context)
- Integration with MCP server (queries resources, invokes tools)
- Verification tests in skill instructions

**Addresses:**
- SKILL.md + CLAUDE.md (table stakes)

**Avoids:**
- Context window overflow (Pitfall 9) — keep under 300 lines, use references/
- Context-free instructions (Anti-pattern 6) — provide WHY not just WHAT
- Eager loading references (Anti-pattern 3) — progressive disclosure

**Uses:**
- CSS token mappings (references in skill docs)
- MCP server tools and resources (queries during transformation)

**Research flag:** Standard Skill patterns, no additional research needed.

---

### Phase 5: Remaining Components (49 components)
**Rationale:** With foundation, top 10 examples, MCP tools, and Skill complete, accelerate through remaining components using established patterns. Prioritize by usage tier: "Frequently Used" (20-25 components), "Situational" (10-15), "Rarely Used" (10-15).

**Delivers:**
- Remaining 49 shadcn components transformed
- Complete component-level transformation rules (all 59)
- Component mapping documentation (auto-generated)
- Visual regression testing setup (Chromatic or Percy)
- Mobile responsiveness testing (Tabler's exact breakpoints)

**Addresses:**
- Complete shadcn/ui coverage (table stakes) — 100% (59/59)
- Component-level transformation rules (table stakes) — complete
- Component mapping documentation (differentiator)

**Avoids:**
- Visual regression testing skipped (Pitfall 12) — automate before scaling
- Mobile responsiveness ignored (Pitfall 15) — test all breakpoints

**Uses:**
- Patterns established in Phase 2
- MCP tools for automation
- Skill for guidance

**Research flag:** Standard patterns, no additional research needed.

---

### Phase 6: Demo Admin Dashboard
**Rationale:** Validates all components work together in realistic context. Proves transformation quality and provides self-service examples for adoption.

**Delivers:**
- Next.js App Router admin dashboard
- Route-based component showcase:
  - `app/(showcase)/buttons/page.tsx`
  - `app/(showcase)/forms/page.tsx`
  - `app/(showcase)/tables/page.tsx`
  - `app/(showcase)/navigation/page.tsx`
  - etc. (category per route)
- Data visualization (charts, tables with realistic mock data)
- User management UI demo
- Layout variations
- Interactive widgets
- Theme switcher (light/dark mode toggle)
- Visual isolation for Tabler reference panels (shadow DOM or iframes)

**Addresses:**
- Demo admin dashboard (table stakes)

**Avoids:**
- CSS conflicts between demo and components (Pitfall 3) — shadow DOM isolation
- Admin panel overload (Pitfall 13) — prioritize clarity, 20% features = 80% value
- Monolithic showcase (Anti-pattern 5) — category-based routes
- Mixing Bootstrap/Tailwind (Pitfall 14) — namespace Tabler reference styles

**Uses:**
- All 59 transformed components
- CSS Theming Layer
- next-themes for theme switching

**Research flag:** **MIGHT NEED RESEARCH** — If demo requires specific admin features (e.g., complex charts, data grids), may need library-specific research. Otherwise, standard Next.js patterns.

---

### Phase 7: Documentation & Polish
**Rationale:** After core functionality proven, add documentation and developer experience enhancements.

**Delivers:**
- Installation guide
- Transformation guide (how to apply to existing project)
- API documentation for MCP tools/resources
- Troubleshooting guide
- Migration checklist
- Performance optimization
- Bundle size analysis

**Addresses:**
- User onboarding
- Self-service adoption

**Research flag:** Standard documentation, no additional research needed.

---

### Phase Ordering Rationale

- **Phase 0 before Phase 1:** Foundation decisions (CSS isolation, folder structure) must be made before any code
- **Phase 1 is critical path:** CSS Theming Layer blocks all component, Skill, and MCP work
- **Phase 2 validates Phase 1:** Top 10 components prove token system works
- **Phase 3 parallel with Phase 2 (later):** MCP can start once CSS layer complete; doesn't block initial component work
- **Phase 4 depends on Phase 1 + 3:** Skill references CSS tokens and queries MCP
- **Phase 5 accelerates with Phase 2-4 complete:** Established patterns + automation enable rapid component transformation
- **Phase 6 validates everything:** Demo proves full integration works
- **Phase 7 after proven:** Document what works, not what's planned

**Dependency graph:**
```
Phase 0 (Setup)
    ↓
Phase 1 (CSS Theming Layer) ← CRITICAL PATH
    ↓
    ├→ Phase 2 (Top 10 Components)
    ├→ Phase 3 (MCP Server) ← Can parallelize after Phase 1
    └→ Phase 4 (Skill) ← Depends on Phase 1 + 3
         ↓
    Phase 5 (Remaining 49) ← Uses Phase 2 patterns + 3-4 tools
         ↓
    Phase 6 (Demo) ← Validates everything
         ↓
    Phase 7 (Docs)
```

**How this avoids pitfalls:**
- CSS theming layer established before components (prevents Pitfalls 1, 2, 6, 8)
- Accessibility testing built into Phase 2 process (prevents Pitfall 4)
- CSS isolation designed in Phase 0 (prevents Pitfall 3)
- MCP security reviewed in Phase 3 (prevents Pitfall 11)
- Visual regression automated before Phase 5 scaling (prevents Pitfall 12)
- Demo uses shadow DOM isolation (prevents Pitfall 3 in Phase 6)

### Research Flags

**Phases needing deeper research:**
- **Phase 1 (CSS Theming Layer):** Novel integration—no prior art for automated Tailwind v4 → Bootstrap 5 conversion. Needs research into exact Tabler CSS values, semantic mapping strategy, PostCSS plugin configuration, naming convention conflicts.
- **Phase 6 (Demo Admin Dashboard):** Potentially needs research if specific chart libraries or data grid components required. Otherwise standard Next.js patterns suffice.

**Phases with standard patterns (skip research-phase):**
- **Phase 0:** Standard Next.js setup with Tailwind v4
- **Phase 2:** Standard shadcn component customization patterns
- **Phase 3:** Well-documented MCP server patterns (official TypeScript SDK)
- **Phase 4:** Established Skill authoring conventions (Anthropic docs)
- **Phase 5:** Applies patterns from Phase 2 at scale
- **Phase 7:** Standard documentation practices

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All technologies verified via official docs; versions confirmed via npm registry and release notes; Next.js 15 + React 19 + Tailwind v4 + MCP SDK 1.x all production-ready for 2026 |
| Features | MEDIUM | shadcn component list verified (HIGH confidence from official docs); Tabler specifics verified via GitHub source and docs (MEDIUM—need exact CSS values); admin dashboard patterns from multiple sources (MEDIUM—common patterns identified but project-specific needs may vary) |
| Architecture | HIGH | Multi-layer CSS variable pattern verified via shadcn theming docs; MCP architecture verified via official spec; Bridge/Adapter patterns established; Next.js App Router patterns verified; progressive disclosure confirmed via Skill best practices |
| Pitfalls | MEDIUM-HIGH | CSS specificity conflicts well-documented (HIGH); accessibility pitfalls verified via Radix docs and WCAG standards (HIGH); design token pitfalls from multiple migration case studies (MEDIUM); MCP security verified via official security guides (HIGH) |

**Overall confidence:** MEDIUM-HIGH

Stack and architecture choices are solid (HIGH confidence). Feature completeness and transformation approach are well-researched but have novel aspects requiring validation (MEDIUM). The primary uncertainty is the design token transformation pipeline—while the approach (PostCSS, 3-layer mapping) is sound, no existing solution exists for Tailwind v4 → Bootstrap 5 conversion, requiring custom implementation.

### Gaps to Address

- **Exact Tabler CSS values:** Research identified Tabler uses Bootstrap 5.3 + custom `tblr-` prefix variables, but exact values require parsing source SCSS. **Handling:** Phase 1 must clone Tabler GitHub repo and extract all design tokens before component work begins.

- **PostCSS transformation configuration:** While PostCSS Custom Properties plugin is identified, exact configuration for Tailwind v4 `@theme` → Bootstrap variable conversion needs experimentation. **Handling:** Allocate experimentation time in Phase 1; may need custom PostCSS plugin if existing plugins insufficient.

- **Tabler component equivalents:** Verify Tabler has visual equivalent for all 59 shadcn components; identify any gaps. **Handling:** Cross-reference Tabler component library in Phase 1; document any components requiring custom interpretation.

- **Performance impact of 3-layer CSS variables:** Unknown if 3-layer variable chain impacts runtime performance. **Handling:** Benchmark in Phase 2 with real components; optimize if needed (could flatten to 2 layers if Layer 2 semantics prove unnecessary).

- **MCP tool performance at scale:** Unknown if MCP server can handle real-time transformations for all 59 components without degradation. **Handling:** Benchmark in Phase 3; optimize tool response times; consider caching strategies.

- **shadcn Radix UI vs Base UI differences:** Research noted shadcn offers both Radix UI and Base UI variants; defer multi-framework support to v2+, but document any structural differences discovered during Phase 2-5 for future reference.

## Sources

### Primary (HIGH confidence)
- [Next.js 15 Release](https://nextjs.org/blog/next-15) — Framework version verification, React 19 compatibility
- [Tailwind CSS v4.0 Release](https://tailwindcss.com/blog/tailwindcss-v4) — @theme directive, CSS-first config, performance improvements
- [shadcn/ui Installation - Next.js](https://ui.shadcn.com/docs/installation/next) — Component library setup, CLI usage
- [shadcn/ui Theming](https://ui.shadcn.com/docs/theming) — CSS variable naming convention, background/foreground pattern
- [shadcn/ui Components](https://ui.shadcn.com/docs/components) — Complete component list (59 verified)
- [Model Context Protocol Specification](https://modelcontextprotocol.io/specification/2025-11-25) — Tools, resources, prompts primitives
- [@modelcontextprotocol/sdk on npm](https://www.npmjs.com/package/@modelcontextprotocol/sdk) — Version 1.26.0 verification
- [Claude Code Skills Guide](https://code.claude.com/docs/en/skills) — SKILL.md format, progressive disclosure
- [Zod Documentation](https://zod.dev/) — Schema validation, TypeScript integration
- [TypeScript 5.9 Release Notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html) — Version verification
- [Node.js Releases](https://nodejs.org/en/about/previous-releases) — LTS timeline, v22 EOL April 2027
- [Bootstrap 5.3 CSS Variables](https://getbootstrap.com/docs/5.3/customize/css-variables/) — Design token structure
- [Tabler GitHub Repository](https://github.com/tabler/tabler) — Source SCSS variables, component structure

### Secondary (MEDIUM confidence)
- [Tailwind CSS 4 @theme Guide (2025)](https://medium.com/@sureshdotariya/tailwind-css-4-theme-the-future-of-design-tokens-at-2025-guide-48305a26af06) — Design token patterns
- [shadcn UI Complete Guide (2026)](https://designrevision.com/blog/shadcn-ui-guide) — Ecosystem overview, best practices
- [Model Context Protocol: A Complete Guide for 2026](https://fast.io/resources/model-context-protocol/) — MCP architecture patterns
- [MCP Server TypeScript Guide (2026)](https://noqta.tn/en/tutorials/build-mcp-server-typescript-2026) — Implementation patterns
- [Claude Skills and CLAUDE.md: a practical 2026 guide](https://www.gend.co/blog/claude-skills-claude-md-guide) — 150-line limit, best practices
- [Writing a good CLAUDE.md](https://www.humanlayer.dev/blog/writing-a-good-claude-md) — Behavioral directive patterns
- [Design Token-Based UI Architecture](https://martinfowler.com/articles/design-token-based-ui-architecture.html) — Multi-layer token architecture
- [Migrating from Bootstrap to Tailwind](https://johnzanussi.com/posts/bootstrap-to-tailwind-migration) — Migration patterns
- [Bootstrap to Tailwind Migration Guide](https://petarivanov.me/blog/step-by-step-guide-migrate-a-react-app-from-bootstrap-to-tailwind-css/) — Component transformation strategies
- [Visual regression testing of shadcn-ui with Storybook](https://www.lost-pixel.com/blog/visual-regression-testing-of-shadcn-ui-with-storybook) — Testing approach
- [shadcn UI Best Practices for 2026](https://medium.com/write-a-catalyst/shadcn-ui-best-practices-for-2026-444efd204f44) — Component patterns
- [Customizing shadcn/ui Themes Without Breaking Updates](https://medium.com/@sureshdotariya/customizing-shadcn-ui-themes-without-breaking-updates-a3140726ca1e) — Safe customization strategies
- [MCP Security Survival Guide](https://towardsdatascience.com/the-mcp-security-survival-guide-best-practices-pitfalls-and-real-world-lessons/) — Security patterns
- [Model Context Protocol Security Risks](https://www.redhat.com/en/blog/model-context-protocol-mcp-understanding-security-risks-and-controls) — Input validation, auth

### Tertiary (LOW confidence)
- [Admin Dashboard: Ultimate Guide, Templates & Examples (2026)](https://www.weweb.io/blog/admin-dashboard-ultimate-guide-templates-examples) — Common feature patterns (needs validation)
- [21+ Best Next.js Admin Dashboard Templates - 2026](https://nextjstemplates.com/blog/admin-dashboard-templates) — Feature analysis (marketing-focused)

---
*Research completed: 2026-02-16*
*Ready for roadmap: yes*
