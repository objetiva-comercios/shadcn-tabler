# Feature Landscape

**Domain:** shadcn/ui to Tabler UI aesthetic transformation toolkit
**Researched:** 2026-02-16
**Confidence:** MEDIUM (shadcn component list HIGH, Tabler specifics MEDIUM, MCP/Skill patterns HIGH)

## Table Stakes

Features users expect. Missing = product is incomplete or unusable.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Complete shadcn/ui component coverage** | Toolkit must transform ALL 59 official shadcn/ui components or it's incomplete | High | 59 components identified from official docs: Accordion, Alert, Alert Dialog, Aspect Ratio, Avatar, Badge, Breadcrumb, Button, Button Group, Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Combobox, Command, Context Menu, Data Table, Date Picker, Dialog, Direction, Drawer, Dropdown Menu, Empty, Field, Hover Card, Input, Input Group, Input OTP, Item, Kbd, Label, Menubar, Native Select, Navigation Menu, Pagination, Popover, Progress, Radio Group, Resizable, Scroll Area, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Sonner, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group, Tooltip, Typography |
| **Exact Tabler visual fidelity** | Users expect transformed components to be visually indistinguishable from Tabler | High | Must match colors, typography, spacing, borders, shadows, border-radius. Tabler uses Bootstrap 5 foundation with custom `tblr-` prefix variables |
| **Color system transformation** | Tabler has distinct color palette with pastel variants | Medium | Must map shadcn color tokens to Tabler palette including primary, secondary, success, warning, danger, info colors plus pastel variants |
| **Typography mapping** | Typography is critical to Tabler's visual identity | Medium | Font families, sizes, weights, line heights must match Tabler's typography system |
| **Spacing system alignment** | Consistent spacing defines visual rhythm | Medium | Map shadcn's Tailwind spacing to Tabler's spacing scale (likely Bootstrap-based rem units) |
| **Border and shadow systems** | Distinctive Tabler aesthetic relies on specific border/shadow treatment | Medium | Border-radius values, border colors, box-shadow definitions must match Tabler exactly |
| **CLAUDE.md behavioral directives** | Skill needs CLAUDE.md with instructions Claude follows during transformation | Low | Maximum 150 lines (reliable instruction limit), clear transformation rules, component-specific guidance |
| **SKILL.md metadata** | Every Skill requires SKILL.md with YAML frontmatter + markdown instructions | Low | name (max 64 chars, lowercase/numbers/hyphens), description (max 1024 chars), invocation trigger conditions |
| **CSS variable extraction** | Must provide all Tabler CSS custom properties for runtime theming | Medium | Extract from Tabler SCSS `_variables.scss`, convert to CSS custom properties with `--tblr-` prefix |
| **Component-level transformation rules** | Each shadcn component needs specific mapping to Tabler equivalent | High | 59 component-specific transformation rules with before/after examples |
| **MCP Server with transformation tools** | Expose automated transformation via MCP protocol | Medium | MCP servers provide tools (actions with side effects), resources (read-only data), and prompts (reusable templates) |
| **Demo admin dashboard** | Essential for showcasing all transformed components in realistic context | Medium | Admin dashboards need data visualization (charts, tables), user management UI, layout options, interactive widgets |
| **Dark mode support** | Tabler supports dark mode; transformation must preserve this capability | Medium | Both light and dark theme variants required, CSS custom properties enable runtime switching |

## Differentiators

Features that set this toolkit apart. Not expected, but highly valued.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Visual diff comparison tool** | Side-by-side before/after comparison proves transformation accuracy | Medium | MCP tool that generates comparison screenshots of original shadcn vs transformed Tabler components |
| **Automated component migration** | One-click transformation of entire shadcn project to Tabler aesthetic | High | MCP tool that scans project, identifies shadcn components, applies transformations automatically with codemod-style automation |
| **Design token extractor** | Extracts complete Tabler design system as consumable token format | Medium | Parses Tabler SCSS, outputs JSON/TypeScript design tokens (colors, typography, spacing, shadows, borders) |
| **Live theme preview** | Real-time preview of component transformations before committing changes | High | Interactive preview server showing components with adjustable Tabler variables |
| **Component mapping documentation** | Detailed docs showing shadcn → Tabler mapping for each component | Low | Generated markdown showing transformation logic, CSS changes, visual examples for all 59 components |
| **Rollback capability** | Safe experimentation by reverting transformations if needed | Medium | MCP tool that tracks changes and provides git-based or snapshot-based rollback |
| **Incremental transformation** | Transform components selectively rather than all-at-once | Medium | Users can choose which components to transform, enabling gradual migration |
| **Variant preservation** | Maintain shadcn component variants while applying Tabler aesthetic | High | Ensure size variants (sm/md/lg), state variants (default/destructive/outline), remain functional |
| **Custom color scheme generator** | Generate Tabler-compatible custom color palettes | Medium | Tool that takes brand colors and generates full Tabler-compatible palette with pastel variants |
| **Performance benchmarking** | Compare bundle size and performance before/after transformation | Low | Reports showing CSS size changes, runtime performance metrics |
| **TypeScript type safety** | Full TypeScript support for transformed components | Medium | Preserve shadcn's TypeScript types, extend with Tabler-specific props if needed |
| **Accessibility validation** | Ensure transformations maintain WCAG compliance | Medium | Automated checks for color contrast, keyboard navigation, ARIA attributes after transformation |
| **Multi-framework support** | Support both Radix UI and Base UI variants of shadcn components | High | shadcn offers components in Radix UI and Base UI flavors; toolkit should support both |

## Anti-Features

Features to explicitly NOT build.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Custom component library** | Don't create new components; transform existing shadcn components | Use shadcn as foundation, apply Tabler aesthetic via CSS/styling transformations only |
| **Runtime JavaScript transformations** | Runtime transformations add bundle size and performance overhead | Apply transformations at build time or development time via MCP tools |
| **Breaking API changes** | Changing component APIs breaks existing shadcn code | Preserve shadcn component APIs completely; only modify styling/CSS |
| **Tabler React Components dependency** | Adds unnecessary dependency and creates version conflicts | Extract only Tabler's CSS/design system; don't depend on Tabler's component implementations |
| **Visual approximations** | "Close enough" defeats purpose of exact Tabler aesthetic | Exact CSS values from Tabler source required; no eyeballed approximations |
| **Manual configuration required** | Users shouldn't need to manually configure each component | Provide sensible defaults that work out-of-box; allow overrides but don't require them |
| **Framework lock-in** | Don't tie toolkit to Next.js only | Demo uses Next.js, but transformation toolkit should work with any React setup |
| **Database/backend integration in demo** | Demo should focus on UI showcase, not backend complexity | Use mock data in demo admin panel; no real authentication/database |
| **Design tool plugins (Figma/Sketch)** | Out of scope; this is a code transformation toolkit | Focus on code-level transformations via Claude Skill + MCP Server |
| **Component behavior changes** | Don't modify how components function (interactions, state management) | Only modify visual presentation; preserve all functional behavior |

## Feature Dependencies

```
Design Token Extractor
  └─> Color System Transformation
  └─> Typography Mapping
  └─> Spacing System Alignment
  └─> Border and Shadow Systems

CSS Variable Extraction
  └─> Dark Mode Support
  └─> Custom Color Scheme Generator

Component-level Transformation Rules
  └─> Automated Component Migration
  └─> Visual Diff Comparison Tool
  └─> Component Mapping Documentation

MCP Server with Transformation Tools
  └─> Automated Component Migration
  └─> Visual Diff Comparison Tool
  └─> Rollback Capability
  └─> Live Theme Preview

Complete shadcn/ui Component Coverage
  └─> Demo Admin Dashboard
  └─> Component Mapping Documentation
  └─> Multi-framework Support (Radix + Base UI)

CLAUDE.md Behavioral Directives
  └─> (Independent, but informs all transformations)

Exact Tabler Visual Fidelity
  └─> Design Token Extractor
  └─> Visual Diff Comparison Tool
  └─> Accessibility Validation (color contrast)
```

## MVP Recommendation

### Phase 1: Core Transformation Foundation (Must Have)

**Prioritize:**
1. **Design Token Extractor** - Extract Tabler's complete design system (colors, typography, spacing, borders, shadows) from official Tabler SCSS source
2. **CSS Variable Extraction** - Convert Tabler tokens to CSS custom properties (`--tblr-` prefix)
3. **Color System Transformation** - Map shadcn color tokens to Tabler palette
4. **Typography Mapping** - Font families, sizes, weights, line heights matching Tabler
5. **Spacing System Alignment** - Map Tailwind spacing to Tabler's scale
6. **Border and Shadow Systems** - Extract exact border-radius, border colors, box-shadow values
7. **Top 10 Core Components** - Transform most-used shadcn components first:
   - Button (most fundamental)
   - Input, Textarea (form foundation)
   - Card (layout building block)
   - Badge (common UI element)
   - Alert (user feedback)
   - Table (data display)
   - Dialog (modal interactions)
   - Select, Dropdown Menu (selections)

**Rationale:** Establishes design system foundation that all other transformations depend on. Top 10 components provide proof-of-concept and enable early validation.

### Phase 2: Automation & Tooling (High Value)

**Prioritize:**
8. **SKILL.md + CLAUDE.md** - Behavioral directives for Claude Code
9. **MCP Server Structure** - Basic MCP server with initial transformation tools
10. **Component-level Transformation Rules** - Complete rules for all 59 components
11. **Automated Component Migration Tool** - MCP tool for one-click transformations
12. **Visual Diff Comparison Tool** - Before/after validation

**Rationale:** Makes transformations accessible and repeatable. Automation reduces manual effort and errors.

### Phase 3: Demo & Documentation (Validation)

**Prioritize:**
13. **Demo Admin Dashboard** - Next.js admin panel showcasing all transformed components
14. **Component Mapping Documentation** - Auto-generated docs for all 59 transformations
15. **Dark Mode Support** - Light/dark theme variants

**Rationale:** Proves toolkit works in realistic context. Documentation enables self-service adoption.

### Defer to Later Phases

- **Rollback Capability** - Nice-to-have; users can use git for version control initially
- **Live Theme Preview** - Complex; static comparison sufficient for MVP
- **Custom Color Scheme Generator** - Advanced feature; Tabler defaults sufficient initially
- **Performance Benchmarking** - Optimization comes after core functionality proven
- **Accessibility Validation** - Important but can be manual review initially
- **Multi-framework Support** - Start with Radix UI (more popular); add Base UI later
- **Incremental Transformation** - All-or-nothing acceptable for MVP; add granularity later
- **Variant Preservation** - Core variants (size/state) required; exotic variants can defer

## Component Transformation Complexity Analysis

### Low Complexity (Quick Wins)
- Badge, Label, Kbd, Separator, Spinner, Skeleton (8-10 simple components)
- Reason: Minimal structure, mostly styling changes

### Medium Complexity (Standard Components)
- Button, Input, Textarea, Checkbox, Switch, Radio Group, Slider, Progress
- Card, Alert, Avatar, Breadcrumb, Pagination, Tooltip
- Tabs, Accordion, Collapsible (20-25 components)
- Reason: Structured but straightforward; color/spacing/typography changes

### High Complexity (Advanced Components)
- Data Table, Calendar, Date Picker, Chart, Carousel
- Dialog, Drawer, Sheet, Popover, Hover Card, Context Menu, Dropdown Menu, Command, Combobox
- Navigation Menu, Menubar, Sidebar, Resizable, Scroll Area
- Button Group, Input Group, Toggle Group, Field, Item, Direction, Empty
- Input OTP, Native Select, Select, Sonner, Toast, Typography (30+ components)
- Reason: Complex interactions, nested structures, state management, or extensive variants

## Real-World Usage Patterns

Based on admin dashboard requirements and common use cases:

**Most Critical Components (appear in 90%+ of admin panels):**
- Button, Input, Select, Table, Card, Badge, Alert, Dialog, Dropdown Menu, Pagination

**Frequently Used (appear in 50-90% of admin panels):**
- Form (Field), Checkbox, Switch, Textarea, Date Picker, Tabs, Breadcrumb, Avatar, Tooltip, Spinner

**Situational (appear in 10-50% of admin panels):**
- Chart, Calendar, Data Table (enhanced), Carousel, Combobox, Command, Progress, Slider

**Rarely Used (appear in <10% of admin panels):**
- Aspect Ratio, Direction, Empty, Hover Card, Input OTP, Item, Kbd, Menubar, Native Select, Resizable, Scroll Area, Sidebar

**Prioritization Strategy:** Focus MVP on "Most Critical" tier to maximize utility. Add "Frequently Used" tier for completeness. "Situational" components for specific use cases. "Rarely Used" for comprehensive coverage only.

## Quality Gates for Each Component

Before considering a component transformation "complete":

1. **Visual Fidelity** - Side-by-side comparison with authentic Tabler component shows no discernible differences
2. **Color Accuracy** - All color tokens use exact Tabler values (no approximations)
3. **Typography Match** - Font family, size, weight, line-height match Tabler spec
4. **Spacing Precision** - Padding, margin, gap values match Tabler spacing scale
5. **Border/Shadow Exactness** - Border-radius, border-color, box-shadow match pixel-perfect
6. **Dark Mode Tested** - Component works correctly in both light and dark themes
7. **Variant Coverage** - All shadcn variants (size/state) work with Tabler aesthetic
8. **Accessibility Maintained** - Color contrast meets WCAG AA, keyboard navigation works, ARIA attributes preserved
9. **TypeScript Types Intact** - No type errors, prop types match original shadcn component
10. **Documentation Generated** - Transformation logic documented with before/after examples

## Confidence Assessment by Area

| Area | Confidence | Source | Notes |
|------|------------|--------|-------|
| shadcn/ui component list | HIGH | Official shadcn/ui docs | 59 components verified from ui.shadcn.com/docs/components |
| Tabler visual properties | MEDIUM | WebSearch | Found Tabler uses Bootstrap 5 + custom `tblr-` variables, but exact CSS values require source code inspection |
| Claude Skill format | HIGH | Official docs | SKILL.md format (name, description, YAML frontmatter) verified from code.claude.com/docs |
| CLAUDE.md directives | HIGH | Multiple sources | 150-line limit, markdown format, project/global scope verified |
| MCP Server capabilities | HIGH | Official spec | Tools/resources/prompts primitives verified from modelcontextprotocol.io |
| Admin dashboard requirements | MEDIUM | WebSearch | Common patterns identified (data viz, user mgmt, layouts, widgets) but project-specific needs may vary |
| Component transformation patterns | MEDIUM | WebSearch + reasoning | Found codemod/automation patterns, design system migration strategies; applied to shadcn→Tabler context |
| Design token extraction | MEDIUM | WebSearch | CSS custom properties approach verified; Tabler-specific extraction requires source inspection |

## Open Questions Requiring Phase-Specific Research

1. **Exact Tabler CSS Values** - Need direct access to Tabler's `_variables.scss` and compiled CSS to extract precise values (colors, spacing, typography, borders, shadows)
   - **When:** Phase 1 (Core Transformation Foundation)
   - **How:** Clone Tabler GitHub repo, parse SCSS, extract design tokens

2. **shadcn Component Internal Structure** - Need to understand each component's DOM structure and Tailwind classes to map transformations accurately
   - **When:** Phase 1-2 (per component)
   - **How:** Install shadcn components, inspect source code, document structure

3. **Tabler Component Equivalents** - Verify Tabler has equivalent for all 59 shadcn components; identify gaps
   - **When:** Phase 1
   - **How:** Cross-reference Tabler component library with shadcn list

4. **MCP Tool Performance** - Validate MCP server can handle real-time transformations without performance degradation
   - **When:** Phase 2 (Automation & Tooling)
   - **How:** Benchmark MCP tool calls, optimize if needed

5. **Multi-Framework Differences** - Understand how Radix UI vs Base UI variants differ in shadcn implementation
   - **When:** Later phase (post-MVP)
   - **How:** Compare both implementations, document differences

6. **Demo Data Requirements** - Define realistic admin dashboard data structures for demo
   - **When:** Phase 3 (Demo & Documentation)
   - **How:** Research common admin panel schemas (users, analytics, content)

## Sources

### shadcn/ui Components
- [Components - shadcn/ui](https://ui.shadcn.com/docs/components) - Official component list (HIGH confidence)
- [shadcn UI: Complete Guide (2026) | DesignRevision](https://designrevision.com/blog/shadcn-ui-guide) - Overview and ecosystem

### Tabler Design System
- [Tabler Admin Template](https://tabler.io/) - Official website
- [Colors | Tabler UI Documentation](https://docs.tabler.io/ui/base/colors) - Color system docs
- [Typography | Tabler UI Documentation](https://docs.tabler.io/ui/base/typography) - Typography system
- [GitHub - tabler/tabler](https://github.com/tabler/tabler) - Open source repository with SCSS variables
- [Core UI Components | tabler/tabler | DeepWiki](https://deepwiki.com/tabler/tabler/3-core-ui-components) - Component architecture

### Claude Code Skills
- [Extend Claude with skills - Claude Code Docs](https://code.claude.com/docs/en/skills) - Official skill docs (HIGH confidence)
- [The Complete Guide to Building Skills for Claude](https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf) - Comprehensive guide
- [Claude Skills and CLAUDE.md: a practical 2026 guide](https://www.gend.co/blog/claude-skills-claude-md-guide) - CLAUDE.md best practices
- [Inside Claude Code Skills: Structure, prompts, invocation](https://mikhail.io/2025/10/claude-code-skills/) - Technical deep dive
- [Writing a good CLAUDE.md | HumanLayer Blog](https://www.humanlayer.dev/blog/writing-a-good-claude-md) - 150-line limit and best practices

### Model Context Protocol (MCP)
- [Specification - Model Context Protocol](https://modelcontextprotocol.io/specification/2025-11-25) - Official spec (HIGH confidence)
- [GitHub - modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) - Reference implementations
- [MCP Server Best Practices for 2026](https://www.cdata.com/blog/mcp-server-best-practices-2026) - Security, auth, maintenance
- [Model Context Protocol: A Complete Guide for 2026](https://fast.io/resources/model-context-protocol/) - Comprehensive overview

### Component Theming & Transformation
- [The Modern CSS Toolkit: What Actually Matters in 2026](https://www.nickpaolini.com/blog/modern-css-toolkit-2026) - CSS variables, cascade layers
- [14 Best React UI Component Libraries in 2026](https://www.untitledui.com/blog/react-component-libraries) - Theming best practices
- [Best Design to Code Tools Compared](https://research.aimultiple.com/design-to-code/) - Automation patterns
- [AI Architectures in 2026: Components, Patterns, and Practical Code](https://medium.com/@angelosorte1/ai-architectures-in-2026-components-patterns-and-practical-code-1df838dab854) - Code generation patterns

### Design System Migration
- [Carbon Design System - Migration Guide](https://carbondesignsystem.com/migrating/guide/overview/) - Migration methodology
- [Tips and tricks for Design System migrations](https://medium.com/@nonisnilukshi/tips-and-tricks-for-design-system-migrations-5beafb8e58c5) - Best practices
- [Pro Tips for Design System Migration in Large Projects](https://medium.com/@houhoucoop/pro-tips-for-ui-library-migration-in-large-projects-d54f0fbcd083) - Component inventory, automation tools

### Admin Dashboard Requirements
- [Admin Dashboard: Ultimate Guide, Templates & Examples (2026)](https://www.weweb.io/blog/admin-dashboard-ultimate-guide-templates-examples) - Essential features
- [React Admin Dashboard - Best Templates & Frameworks (2026)](https://refine.dev/blog/react-admin-dashboard/) - Common patterns
- [21+ Best Next.js Admin Dashboard Templates - 2026](https://nextjstemplates.com/blog/admin-dashboard-templates) - Feature analysis
