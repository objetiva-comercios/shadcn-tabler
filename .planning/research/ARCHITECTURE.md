# Architecture Patterns

**Domain:** Component theming transformation toolkit
**Researched:** 2026-02-16

## Recommended Architecture

The shadcn-to-Tabler transformation toolkit uses a **multi-layer adapter architecture** that bridges incompatible design systems through progressive disclosure and transformation layers.

```
┌─────────────────────────────────────────────────────────────────┐
│                      Claude Code Agent                          │
│  (Consumer of all 3 deliverables)                              │
└────────────┬────────────────────────────┬─────────────────────┘
             │                            │
             │ Skill                      │ MCP Client
             │ Progressive                │ Requests
             │ Disclosure                 │
             │                            │
┌────────────▼────────────┐    ┌──────────▼──────────────┐
│  Claude Code Skill      │    │    MCP Server           │
│  (.claude/skills/)      │    │                         │
├─────────────────────────┤    ├─────────────────────────┤
│ • SKILL.md              │    │ Resources:              │
│   - Metadata (always)   │    │ • Component schemas     │
│   - Instructions (lazy) │    │ • Design token mappings │
│ • references/           │    │ • Transformation rules  │
│   - design-tokens.md    │    │                         │
│   - components.md       │    │ Tools:                  │
│   - patterns.md         │    │ • transform-component   │
│ • scripts/              │    │ • query-aesthetic       │
│   - validate.ts         │    │ • map-tokens            │
└─────────────────────────┘    └─────────────────────────┘
             │                            │
             │ References                 │ Provides data
             │                            │
┌────────────▼────────────────────────────▼─────────────────┐
│              CSS Theming Layer                             │
│              (globals.css)                                 │
├────────────────────────────────────────────────────────────┤
│ Layer 1: Tabler Primitives (OKLCH)                        │
│   --tabler-primary-500, --tabler-neutral-50, etc.         │
│                                                            │
│ Layer 2: Semantic Mapping (Bridge)                        │
│   --color-interactive: var(--tabler-primary-500)          │
│   --color-surface: var(--tabler-neutral-50)               │
│                                                            │
│ Layer 3: shadcn Aliases (Contract)                        │
│   --primary: var(--color-interactive)                     │
│   --background: var(--color-surface)                      │
│                                                            │
│ @layer reset, base, components, utilities                 │
└────────────────────────────────────────────────────────────┘
             │
             │ Consumes
             │
┌────────────▼────────────────────────────────────────┐
│         Next.js Demo App                            │
│         (app/)                                      │
├─────────────────────────────────────────────────────┤
│ • app/layout.tsx                                    │
│   - Loads globals.css                               │
│   - Provides theme context                          │
│                                                     │
│ • app/components/                                   │
│   - shadcn components (Tabler-styled)               │
│                                                     │
│ • app/(showcase)/                                   │
│   - page.tsx (component gallery)                    │
│   - buttons/page.tsx                                │
│   - forms/page.tsx                                  │
│   - tables/page.tsx                                 │
│                                                     │
│ • app/api/ (optional)                               │
│   - Live data for interactive demos                 │
└─────────────────────────────────────────────────────┘
```

### Component Boundaries

| Component | Responsibility | Communicates With | Interface |
|-----------|---------------|-------------------|-----------|
| **Claude Code Skill** | Behavioral directives for implementing Tabler-styled shadcn components | MCP Server (queries), Developer (instructions) | SKILL.md (markdown), references/ (docs), scripts/ (executable) |
| **MCP Server** | Automated transformation and query tools for component data | Claude Code Agent (requests), Skill (data source) | Tools (Zod schemas), Resources (JSON/text) |
| **CSS Theming Layer** | Translates Tabler design tokens to shadcn CSS variables | Next.js app (consumption), Skill (reference) | CSS custom properties (3-layer mapping) |
| **Next.js Demo App** | Proves all components work with Tabler aesthetic | End users (showcase), Developers (examples) | React components, App Router pages |

### Data Flow

```
Design Intent Flow:
Tabler Design System → Token Extraction → Primitive Tokens (--tabler-*) →
Semantic Mapping (--color-*) → shadcn Aliases (--primary, --background) →
shadcn Components → Next.js Demo

Knowledge Flow (Development):
Developer Request → Claude Code Agent → Skill (metadata check) →
Skill (full load if relevant) → MCP Server (if data needed) →
MCP Resources (component schemas, token mappings) →
Claude generates code using Skill instructions + MCP data

Validation Flow:
New Component → Validate Script → Checks token usage →
Verifies Tabler aesthetic compliance → Reports issues
```

## Patterns to Follow

### Pattern 1: Progressive Disclosure (Claude Code Skill)

**What:** Three-level loading system that manages context window efficiently.

**When:** Loading skill instructions and reference materials.

**Why:** Prevents context window bloat while maintaining comprehensive documentation.

**Example:**

```yaml
# SKILL.md frontmatter (always loaded)
---
name: shadcn-tabler-aesthetic
description: Implements shadcn components with Tabler design aesthetic using CSS custom properties for theming
---

# Instructions (loaded when skill invoked)
When implementing shadcn components...

# references/design-tokens.md (loaded only when referenced)
Detailed token mappings...
```

**Implementation:**
- Metadata (~100 words): Always in context
- SKILL.md content: Loaded when skill is relevant
- references/: Loaded only when Claude needs them
- scripts/: Executed without reading into context

### Pattern 2: Multi-Layer CSS Variable Mapping

**What:** Three abstraction layers that translate Tabler to shadcn.

**When:** Defining theming system.

**Why:** Enables theme switching, maintains semantic meaning, separates concerns.

**Example:**

```css
/* Layer 1: Primitives (never overridden) */
:root {
  --tabler-primary-500: oklch(56% 0.2 250);
  --tabler-neutral-50: oklch(98% 0 0);
  --tabler-neutral-900: oklch(20% 0 0);
}

/* Layer 2: Semantic mapping */
:root {
  --color-interactive: var(--tabler-primary-500);
  --color-surface: var(--tabler-neutral-50);
  --color-text: var(--tabler-neutral-900);
}

/* Layer 3: shadcn contract (overridden in dark mode) */
:root {
  --primary: var(--color-interactive);
  --background: var(--color-surface);
  --foreground: var(--color-text);
}

/* Dark mode: only override Layer 3 */
.dark {
  --background: var(--tabler-neutral-900);
  --foreground: var(--tabler-neutral-50);
}
```

**Benefits:**
- Primitives define options (what exists)
- Semantics define usage (what it means)
- Aliases define contract (what shadcn expects)
- Only aliases change for themes

### Pattern 3: Adapter Pattern for MCP Tools

**What:** MCP tools adapt incompatible interfaces between design systems.

**When:** Transforming components from one design language to another.

**Why:** Makes unrelated design systems (Bootstrap/Tabler → Tailwind/shadcn) work together.

**Example:**

```typescript
// MCP Server tool
import { z } from 'zod';

// Tool schema
const transformComponentSchema = z.object({
  component: z.string().describe('shadcn component name'),
  variant: z.enum(['default', 'outline', 'ghost']),
  applyTablerAesthetic: z.boolean().default(true)
});

// Tool handler
server.tool(
  'transform-component',
  'Transforms shadcn component to Tabler aesthetic',
  transformComponentSchema,
  async ({ component, variant, applyTablerAesthetic }) => {
    // Adapter logic: Bootstrap semantics → Tailwind utilities
    const tokenMap = await getTokenMapping(component);
    const transformed = applyTablerTokens(component, tokenMap);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(transformed, null, 2)
        }
      ]
    };
  }
);
```

**Key concepts:**
- Adapter retrofits incompatible systems
- MCP tools are adapters by nature
- Zod schemas validate transformation inputs
- Resources provide read-only mapping data

### Pattern 4: Resource-Based Component Schemas (MCP)

**What:** MCP resources expose component structure and token mappings as read-only data.

**When:** Claude needs to query component specifications or design tokens.

**Why:** Separates data (resources) from actions (tools), enables caching, provides structured access.

**Example:**

```typescript
// MCP Server resource
server.resource(
  'component-schema',
  'Provides shadcn component schemas with Tabler token mappings',
  async (uri: string) => {
    // URI: component-schema://button
    const componentName = uri.split('//')[1];
    const schema = await loadComponentSchema(componentName);

    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(schema, null, 2)
        }
      ]
    };
  }
);
```

**Resource types for this project:**
- `component-schema://[component]` - Component structure and props
- `token-mapping://[category]` - Design token mappings (color, spacing, typography)
- `transformation-rules://[pattern]` - Common transformation patterns

### Pattern 5: Route-Based Component Showcase

**What:** Next.js App Router with route groups organizing component categories.

**When:** Building demo/documentation app.

**Why:** Clean URLs, logical grouping, easy navigation, aligns with Next.js 15 conventions.

**Example:**

```
app/
├── layout.tsx              # Root layout (loads globals.css)
├── page.tsx                # Home (overview)
├── (showcase)/             # Route group (doesn't affect URL)
│   ├── layout.tsx          # Showcase-specific layout (nav)
│   ├── buttons/
│   │   └── page.tsx        # /buttons
│   ├── forms/
│   │   └── page.tsx        # /forms
│   ├── tables/
│   │   └── page.tsx        # /tables
│   └── navigation/
│       └── page.tsx        # /navigation
└── components/
    └── ui/                 # shadcn components (Tabler-styled)
```

**Benefits:**
- Route groups organize without affecting URLs
- Each category gets dedicated page
- Shared layout for navigation
- Aligns with Next.js 15 best practices

### Pattern 6: Bridge Pattern for Design System Translation

**What:** Separate abstraction (shadcn component API) from implementation (Tabler aesthetics).

**When:** Designing the overall system architecture.

**Why:** Allows shadcn API and Tabler aesthetics to vary independently.

**Example:**

```
Abstraction (What):            Implementation (How):
shadcn Button API       ←→     Tabler visual style
- variant prop                 - Border radius
- size prop                    - Color palette
- disabled state              - Typography
                              - Spacing
```

**In code:**

```tsx
// Abstraction: shadcn Button interface (unchanged)
interface ButtonProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

// Implementation: Tabler aesthetic via CSS variables
// Button component uses shadcn API but renders with Tabler tokens
<Button variant="default" size="md">
  {/* Uses --primary (mapped to --tabler-primary-500) */}
</Button>
```

**Key difference from Adapter:**
- Bridge: Designed up-front for independent variation
- Adapter: Retrofitted to make incompatible systems work

**In this project:**
- Bridge = Overall architecture (abstraction vs implementation)
- Adapter = MCP tools (Bootstrap semantics → Tailwind utilities)

## Anti-Patterns to Avoid

### Anti-Pattern 1: Direct shadcn CSS Overrides

**What:** Modifying shadcn component styles directly instead of using CSS variables.

**Why bad:** Breaks theming system, creates maintenance burden, loses shadcn update path.

**Consequences:**
- CSS variables don't cascade properly
- Dark mode breaks
- Can't update shadcn components without conflicts

**Instead:** Always use CSS variable layers. Map Tabler values to shadcn's CSS variable contract.

```css
/* BAD: Direct override */
.button {
  background-color: #0052CC; /* Hardcoded Tabler blue */
}

/* GOOD: CSS variable mapping */
:root {
  --tabler-primary-500: oklch(56% 0.2 250);
  --primary: var(--tabler-primary-500);
}
/* Button uses --primary automatically */
```

### Anti-Pattern 2: Mixing Bootstrap and Tailwind on Same Page

**What:** Using both Bootstrap classes and Tailwind utilities in the same component/page.

**Why bad:** Reset stylesheets conflict, causing broken layouts and unpredictable styling.

**Consequences:**
- Layout breaks due to conflicting resets
- Specificity wars
- Bloated bundle size

**Instead:** Complete transformation to Tailwind. Use adapter pattern in MCP tools to translate Bootstrap semantics to Tailwind utilities in one pass.

```html
<!-- BAD: Mixed frameworks -->
<div class="container d-flex justify-content-center">
  <button class="btn btn-primary px-4 py-2 rounded-md">
    Mix of Bootstrap and Tailwind
  </button>
</div>

<!-- GOOD: Pure Tailwind (transformed) -->
<div class="container mx-auto flex justify-center">
  <button class="bg-primary text-primary-foreground px-4 py-2 rounded-md">
    Pure Tailwind
  </button>
</div>
```

### Anti-Pattern 3: Eager Loading All Skill References

**What:** Loading all reference materials into SKILL.md content instead of using progressive disclosure.

**Why bad:** Wastes context window, slows skill invocation, reduces available space for actual work.

**Consequences:**
- Context window bloat
- Slower responses
- Less room for code generation

**Instead:** Use references/ directory for detailed docs. Reference them in SKILL.md, let Claude load only when needed.

```markdown
<!-- BAD: Everything in SKILL.md -->
# SKILL.md
[5000 words of design token mappings...]
[3000 words of component patterns...]
[2000 words of transformation rules...]

<!-- GOOD: Progressive disclosure -->
# SKILL.md
When mapping design tokens, see `references/design-tokens.md`.
For component patterns, see `references/components.md`.

# references/design-tokens.md
[Detailed token mappings - loaded only when referenced]
```

### Anti-Pattern 4: Tool-Heavy MCP Server

**What:** Implementing everything as tools instead of using resources for read-only data.

**Why bad:** Tools perform actions; using them for data queries is semantically wrong and prevents caching.

**Consequences:**
- No caching benefits
- Confusing API
- Harder to reason about side effects

**Instead:** Resources for data, tools for transformations.

```typescript
// BAD: Tool for read-only data
server.tool('get-token-mapping', 'Gets token mapping', schema, async () => {
  return tokenData; // Should be a resource
});

// GOOD: Resource for read-only data
server.resource('token-mapping', 'Token mappings', async (uri) => {
  return { contents: [{ uri, mimeType: 'application/json', text: tokenData }] };
});

// GOOD: Tool for transformation
server.tool('transform-component', 'Transforms component', schema, async (params) => {
  const transformed = applyTransformation(params); // Action with side effects
  return { content: [{ type: 'text', text: transformed }] };
});
```

### Anti-Pattern 5: Monolithic Component Showcase Page

**What:** All components on a single page instead of dedicated routes per category.

**Why bad:** Slow load times, hard to navigate, difficult to deep-link, poor SEO.

**Consequences:**
- Large bundle size
- Slow initial render
- Can't share direct links to specific components
- Poor developer experience

**Instead:** Route-based organization with categories.

```
# BAD: One page
app/showcase/page.tsx (all components)

# GOOD: Category-based routes
app/(showcase)/buttons/page.tsx
app/(showcase)/forms/page.tsx
app/(showcase)/tables/page.tsx
```

### Anti-Pattern 6: Context-Free Skill Instructions

**What:** Skill instructions that don't explain WHY, only WHAT.

**Why bad:** Claude can't adapt to edge cases or make informed decisions.

**Consequences:**
- Brittle behavior
- Can't handle variations
- Requires human intervention for simple decisions

**Instead:** Provide context and rationale.

```markdown
<!-- BAD: Context-free -->
Use --primary for button backgrounds.

<!-- GOOD: Contextual -->
Use --primary for button backgrounds because it maps to Tabler's
primary color (--tabler-primary-500) through semantic layer
(--color-interactive). This ensures theme switching works correctly
and maintains Tabler's visual hierarchy.
```

## Scalability Considerations

| Concern | At 10 Components | At 50 Components | At 100+ Components |
|---------|------------------|------------------|-------------------|
| **CSS Variable Naming** | Flat structure OK | Need categories (--color-*, --space-*) | Require systematic naming convention with generators |
| **Skill References** | Single references/ file | Split by category (tokens.md, components.md) | Hierarchical: references/components/buttons.md |
| **MCP Resources** | Inline data in code | JSON files | Database or API backend for dynamic queries |
| **Demo App Routes** | Manual routes | Route groups by category | Dynamic routes with metadata-driven generation |
| **Token Mapping** | Manual CSS | Semi-automated with Style Dictionary | Automated pipeline: Figma → tokens → CSS |
| **Validation** | Manual testing | Script-based validation | CI/CD with automated visual regression (Lost Pixel) |

### Scaling Patterns

**10 → 50 Components:**
- Introduce categorization (buttons, forms, navigation, etc.)
- Split skill references by domain
- Add Style Dictionary for token transformation
- Implement basic validation scripts

**50 → 100+ Components:**
- Move from static JSON to dynamic resource backend
- Implement automated token pipeline
- Add visual regression testing (Storybook + Lost Pixel)
- Generate routes/metadata programmatically
- Consider splitting MCP server into domain-specific servers

## Build Order Implications

### Phase 1: Foundation (No Dependencies)

1. **CSS Theming Layer** - Build first
   - No dependencies on other components
   - Enables all other work
   - Can be validated standalone
   - **Output:** globals.css with 3-layer variable mapping

2. **MCP Server Skeleton** - Build in parallel with CSS layer
   - Independent of CSS implementation details
   - Can mock responses initially
   - **Output:** Server setup, tool/resource schemas

### Phase 2: Core Integration (Depends on Phase 1)

3. **Claude Code Skill** - Depends on CSS layer being defined
   - References CSS token mappings
   - Needs CSS layer complete to write accurate instructions
   - **Output:** SKILL.md with references to CSS patterns

4. **MCP Server Implementation** - Depends on CSS layer and skill direction
   - Implements transformation using CSS token mappings
   - Resources expose CSS token structure
   - **Output:** Working tools and resources

### Phase 3: Validation (Depends on Phase 2)

5. **Next.js Demo App** - Depends on CSS layer, skill, MCP server
   - Consumes CSS theming layer
   - Proves skill + MCP work together
   - **Output:** Working showcase with components

6. **Integration Testing** - Depends on all components
   - Tests full workflow: Skill → MCP → Generated code → Demo app
   - **Output:** Test suite, validation scripts

### Critical Path

```
CSS Theming Layer → Claude Code Skill → Next.js Demo App
                ↘                      ↗
                  MCP Server (parallel)
```

**Key Insight:** CSS Theming Layer is the critical path. Nothing else can be completed without knowing the token mapping structure.

**Parallelization Opportunities:**
- CSS Layer + MCP Server skeleton (Phase 1)
- Skill writing + MCP implementation (Phase 2, if CSS layer complete)

**Validation Strategy:**
- Validate CSS layer independently (render shadcn components with new tokens)
- Validate MCP server with test clients before skill integration
- Validate skill with mock MCP responses before full integration

## Sources

### Claude Code Skills
- [Extend Claude with skills - Claude Code Docs](https://code.claude.com/docs/en/skills)
- [Claude Agent Skills: A First Principles Deep Dive](https://leehanchung.github.io/blogs/2025/10/26/claude-skills-deep-dive/)
- [skills/skills/skill-creator/SKILL.md at main · anthropics/skills](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)
- [What Is SKILL.md in Claude Skills? Structure, Resources & Loading](https://skywork.ai/blog/ai-agent/claude-skills-skill-md-resources-runtime-loading/)
- [Inside Claude Code Skills: Structure, prompts, invocation | Mikhail Shilkov](https://mikhail.io/2025/10/claude-code-skills/)

### MCP Architecture
- [Model Context Protocol: A Complete Guide for 2026 | Fast.io](https://fast.io/resources/model-context-protocol/)
- [Specification - Model Context Protocol](https://modelcontextprotocol.io/specification/2025-11-25)
- [Getting Started With MCP Servers: A Technical Deep Dive](https://neo4j.com/blog/developer/model-context-protocol/)
- [Model Context Protocol (MCP): The Complete Developer Guide for 2026](https://publicapis.io/blog/mcp-model-context-protocol-guide)

### MCP TypeScript Implementation
- [GitHub - modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)
- [Building a TypeScript MCP Server: A Guide for Integrating Existing Services](https://medium.com/@jageenshukla/building-a-typescript-mcp-server-a-guide-for-integrating-existing-services-5bde3fc13b23)
- [Build Your First MCP Server with TypeScript: Tools, Resources, and Prompts](https://noqta.tn/en/tutorials/build-mcp-server-typescript-2026)
- [How to Build a Custom MCP Server with TypeScript – A Handbook for Developers](https://www.freecodecamp.org/news/how-to-build-a-custom-mcp-server-with-typescript-a-handbook-for-developers/)
- [Building MCP servers the right way: a production-ready guide in TypeScript](https://maurocanuto.medium.com/building-mcp-servers-the-right-way-a-production-ready-guide-in-typescript-8ceb9eae9c7f)

### CSS Theming & Design Tokens
- [Theming - shadcn/ui](https://ui.shadcn.com/docs/theming)
- [Theming in shadcn UI: Customizing Your Design with CSS Variables](https://medium.com/@enayetflweb/theming-in-shadcn-ui-customizing-your-design-with-css-variables-bb6927d2d66b)
- [The developer's guide to design tokens and CSS variables](https://penpot.app/blog/the-developers-guide-to-design-tokens-and-css-variables/)
- [Design Tokens specification reaches first stable version](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)
- [Design Token-Based UI Architecture](https://martinfowler.com/articles/design-token-based-ui-architecture.html)
- [shadcn/ui Integration | marcusgoll/Spec-Flow | DeepWiki](https://deepwiki.com/marcusgoll/Spec-Flow/7.3-shadcnui-integration)

### Tabler
- [Tabler - Iconic admin template, open-source](https://app-generator.dev/docs/templates/bootstrap/tabler.html)
- [GitHub - tabler/tabler: Tabler is free and open-source HTML Dashboard UI Kit built on Bootstrap](https://github.com/tabler/tabler)

### Next.js Admin Dashboards
- [20 Best Free Next.js Admin Dashboard Templates 2026](https://adminlte.io/blog/nextjs-admin-dashboard-templates/)
- [Next.js & shadcn/ui Admin Dashboard Template](https://vercel.com/templates/next.js/next-js-and-shadcn-ui-admin-dashboard)
- [NextAdmin: Free Next.js Admin Dashboard Templates & 200+ UI Components](https://nextadmin.co/)

### Component Library Patterns
- [React Component Libraries in 2026: The Definitive Guide](https://yakhil25.medium.com/react-component-libraries-in-2026-the-definitive-guide-to-choosing-your-stack-fa7ae0368077)
- [Bridge Design Pattern](https://sourcemaking.com/design_patterns/bridge)
- [Adapter Design Pattern](https://sourcemaking.com/design_patterns/adapter)
- [Difference Between Bridge Pattern and Adapter Pattern](https://www.geeksforgeeks.org/system-design/difference-between-bridge-pattern-and-adapter-pattern/)

### Bootstrap to Tailwind Migration
- [GitHub - awssat/tailwindo: Convert Bootstrap CSS code to Tailwind CSS code](https://github.com/awssat/tailwindo)
- [Migrating from Bootstrap to Tailwind](https://johnzanussi.com/posts/bootstrap-to-tailwind-migration)
- [How to Convert Tailwind CSS to Bootstrap 5 Using AI: The 2026 Migration Guide](https://crea8ivesolution.net/convert-tailwind-css-bootstrap-5-ai/)
- [Step by Step Guide: Migrate a React App from Bootstrap to Tailwind CSS](https://petarivanov.me/blog/step-by-step-guide-migrate-a-react-app-from-bootstrap-to-tailwind-css/)

### Storybook & Component Showcases
- [How to Use Shadcn with Storybook: Full Guide](https://www.polipo.io/blog/how-to-use-shadcn-with-storybook-full-guide)
- [Visual regression testing of shadcn-ui with Storybook](https://www.lost-pixel.com/blog/visual-regression-testing-of-shadcn-ui-with-storybook)
- [Shadcn Storybook Registry](https://awesome-shadcn-ui.com/lloydrichards-shadcn-storybook-registry)

### Modern CSS Architecture
- [The Modern CSS Toolkit: What Actually Matters in 2026](https://www.nickpaolini.com/blog/modern-css-toolkit-2026)
- [Organizing Design System Component Patterns With CSS Cascade Layers](https://css-tricks.com/organizing-design-system-component-patterns-with-css-cascade-layers/)
- [Modern CSS For Dynamic Component-Based Architecture](https://moderncss.dev/modern-css-for-dynamic-component-based-architecture/)
