# Technology Stack

**Project:** shadcn-to-Tabler Transformation Toolkit
**Researched:** 2026-02-16

## Recommended Stack

### Core Framework - Next.js App Router

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Next.js | 15.1+ | React meta-framework with App Router | Production-ready SSR/SSG, Server Components, optimal shadcn/ui integration. v15 is stable with React 19 support. v16 is available but bleeding edge - stick with 15.x for production stability. |
| React | 19.x | UI library | Required for Next.js 15 App Router. React 19 is stable and officially supported by Next.js 15+. |
| TypeScript | 5.9+ | Type safety | Latest stable version (5.9.3). Strict mode recommended for MCP servers. Zod requires TS 5.5+. |
| Node.js | 22.x LTS | Runtime | Active LTS until April 2027 (vs 20.x ending April 2026). 30% faster startup. Use 22.20.0+. |

**Rationale:** Next.js 15 + React 19 + TypeScript 5.9 is the current production-standard stack for 2026. Next.js provides the best shadcn/ui integration, and this version combination is battle-tested.

**Confidence:** HIGH - Verified via official Next.js docs, React 19 release notes, and TypeScript release history.

---

### Claude Code Integration - Skills & MCP

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Claude Code Skills | - | Behavioral directives via SKILL.md | Official Anthropic format. SKILL.md with YAML frontmatter defines when/how Claude invokes the skill. Keep <150 lines, concise examples over verbose docs. |
| @modelcontextprotocol/sdk | 1.26.0+ | MCP Server implementation | Official TypeScript SDK from Anthropic. v1.x is production-ready (v2 expected Q1-Q2 2026). Provides McpServer, transports (stdio, HTTP), and tool registration. |
| Zod | 4.3.6+ | Schema validation for MCP | Required peer dependency for @modelcontextprotocol/sdk. Runtime validation + TypeScript type inference. Latest stable is 4.3.6. |

**Rationale:** Official Anthropic SDK is mandatory for MCP servers. Zod provides type-safe schemas for tool inputs. Skills must follow Anthropic's conventions (YAML frontmatter, concise instructions, examples in templates/).

**Confidence:** HIGH - Official SDK and documentation verified via npm registry and Anthropic docs.

**MCP Server Architecture Best Practices:**
- **Strict TypeScript:** Enable `"strict": true` in tsconfig.json
- **Module System:** Use `"module": "NodeNext"` and `"moduleResolution": "NodeNext"` for ESM
- **Error Handling:** Use Zod schemas for startup config validation (fail early)
- **Tool Registration:** Register all tools before connecting transport
- **Project Structure:**
  ```
  src/
    index.ts          # Server entry point
    lib/              # Reusable utilities and MCP tools
  ```

---

### Styling & Design System - Tailwind CSS v4 + shadcn/ui

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Tailwind CSS | 4.x | Utility-first CSS framework | Stable as of January 2025. CSS-first @theme directive replaces JS config. Up to 5x faster builds, 100x faster incremental. Use v4 for new projects in 2026. |
| shadcn/ui | Latest | Unstyled component primitives | Copy-paste components (not npm installed). Full source code control. CLI: `npx shadcn-ui@latest init` then `shadcn add [component]`. |
| Radix UI | radix-ui (unified) | Accessible primitives | shadcn/ui uses Radix under the hood. As of Feb 2026, new-york style uses unified `radix-ui` package (not separate `@radix-ui/react-*` packages). |
| class-variance-authority | 0.7.1 | Type-safe component variants | Used by shadcn/ui for variant management (size, color, etc.). Type-safe API with TypeScript autocomplete. |
| tailwind-merge | Latest | Tailwind class conflict resolution | Merges Tailwind classes without conflicts. Part of `cn()` utility. |
| clsx | Latest | Conditional class names | Handles conditional styling logic. Part of `cn()` utility. |

**Rationale:**
- **Tailwind v4:** Production-ready, modern CSS features (cascade layers, @property), massive performance gains. CSS-first @theme makes design tokens portable and inspectable in DevTools.
- **shadcn/ui:** Industry standard for Next.js + Tailwind in 2026. Full source control means you can customize every component for Tabler transformation.
- **Radix UI:** Provides accessibility, keyboard navigation, focus management. shadcn/ui is just styled Radix.
- **CVA + cn():** Type-safe variants prevent className bugs. `cn()` utility combines clsx + tailwind-merge for clean conditional styling.

**Installation:**
```bash
# Initialize Next.js with Tailwind
npx create-next-app@latest my-app --typescript --tailwind --eslint --app

# Initialize shadcn/ui (generates components.json, lib/utils.ts, CSS variables)
npx shadcn-ui@latest init

# Add components as needed
npx shadcn-ui@latest add button card dialog
```

**Confidence:** HIGH - Verified via official Tailwind v4 release announcement, shadcn/ui docs, and Radix UI changelog (Feb 2026 unified package).

---

### CSS Design Token Transformation - Tailwind to Bootstrap/Tabler

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| PostCSS | Latest | CSS transformation pipeline | Tailwind v4 uses PostCSS under the hood. Plugin ecosystem for CSS variable manipulation. |
| postcss-custom-properties | Latest | CSS variable transformation | Transforms CSS Custom Properties. Use for converting Tailwind @theme tokens to Bootstrap-compatible variables. Supports :root and scoped selectors. |

**Rationale:**
- **Tailwind v4 @theme:** Defines design tokens in CSS using `@theme` directive. Tokens auto-convert to CSS variables (`--color-primary`, `--space-2`, etc.).
- **Bootstrap 5 CSS Variables:** Bootstrap 5.3 exposes design tokens as CSS custom properties. Direct variable mapping possible.
- **Tabler UI:** Built on Bootstrap 5.3. Uses Bootstrap's CSS variable system + 5,400+ Tabler Icons.
- **Transformation Strategy:**
  1. Extract Tabler's CSS variables (colors, spacing, typography, shadows, borders)
  2. Map to Tailwind v4 @theme tokens
  3. Use PostCSS plugins to transform/override Tailwind's generated variables
  4. shadcn/ui components automatically pick up new variables via `cn()` utility

**PostCSS Plugin Choice:**
- **Use `postcss-custom-properties`** for transformation (supports scoped variables, not just :root)
- **Alternative:** `postcss-css-variables` (more flexible scoping, processes non-:root selectors)

**Tabler Design Tokens:**
- **Colors:** Bootstrap 5 semantic colors (primary, secondary, success, danger, warning, info)
- **Typography:** Bootstrap's `$font-family-base`, `$font-size-base`, `$line-height-base`
- **Spacing:** Bootstrap's `$spacer` scale (0.25rem increments)
- **Borders:** `$border-width`, `$border-radius`, `$border-color`
- **Shadows:** Bootstrap's `$box-shadow`, `$box-shadow-sm`, `$box-shadow-lg`

**Confidence:** MEDIUM - Tailwind v4 @theme verified. Bootstrap 5 CSS variables verified. PostCSS plugin ecosystem verified. However, no prior art found for Tailwind→Bootstrap automated conversion. This is a novel transformation requiring custom PostCSS plugin or CSS override strategy.

**Research Flag:** Phase implementing design system bridging will need deeper research into:
- Exact Tabler CSS variable names/values
- Bootstrap→Tailwind semantic mapping (e.g., `$primary` → `--color-primary`)
- PostCSS plugin configuration for variable replacement
- Potential conflicts between Tailwind and Bootstrap naming conventions

---

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @tabler/icons | 3.36.1 | Icon set (5,900+ MIT icons) | If using Tabler Icons in demo. Compatible with shadcn/ui icon components. |
| lucide-react | Latest | Icon library | Default for shadcn/ui. Consider replacing with Tabler Icons for aesthetic consistency. |
| next-themes | Latest | Dark mode support | shadcn/ui recommended. Handles theme switching for Tailwind v4 CSS variables. |

**Rationale:**
- **Tabler Icons:** Official icon set for Tabler UI. Maintain visual consistency in demo admin panel.
- **next-themes:** shadcn/ui uses this for dark mode. Works with CSS variables, essential for Tabler aesthetic (Bootstrap dark mode).

**Confidence:** HIGH - Verified via npm registry and shadcn/ui documentation.

---

### Development Tools

| Tool | Version | Purpose | Why |
|------|---------|---------|-----|
| ESLint | Latest | Linting | Next.js includes ESLint. Use `eslint-config-next/typescript` for TypeScript rules. |
| Prettier | Latest | Code formatting | Format code consistently. Use `eslint-config-prettier` to disable ESLint formatting rules (deprecated in ESLint v8.53+). |
| @typescript-eslint/parser | Latest | TypeScript parsing for ESLint | Parse TypeScript syntax in ESLint. |
| @typescript-eslint/eslint-plugin | Latest | TypeScript linting rules | TypeScript-specific rules (unused vars, type safety). |

**Configuration:**
```bash
npm install -D prettier eslint-config-prettier @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

**Recommended .eslintrc.json:**
```json
{
  "extends": [
    "next/core-web-vitals",
    "next/typescript",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint"]
}
```

**Rationale:** ESLint for linting (code quality), Prettier for formatting (style). Separation of concerns prevents conflicts. ESLint deprecated formatting rules in v8.53, so Prettier is mandatory for 2026 projects.

**Confidence:** HIGH - Verified via Next.js docs, ESLint deprecation notices, and Prettier best practices.

---

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Meta-framework | Next.js 15 | Vite + React Router | Vite is faster for dev, but Next.js provides SSR/SSG out of the box. Demo admin needs SSR for realistic Tabler showcase. Vite requires manual SSR setup. |
| Component Library | shadcn/ui | Radix Themes | Radix Themes are pre-styled. shadcn/ui gives raw source code, mandatory for Tabler transformation. |
| CSS Framework | Tailwind CSS v4 | Tailwind CSS v3 | v4 is stable (Jan 2025) with @theme directive. CSS-first config makes design token mapping easier than JS config. 5x faster builds. |
| MCP SDK | @modelcontextprotocol/sdk v1.x | @modelcontextprotocol/sdk v2 | v2 expected Q1-Q2 2026, but v1.26.0 is production-ready now. v1.x gets 6mo bug fixes after v2 ships. |
| Node.js | 22.x LTS | 20.x LTS | Node 20 EOL April 2026. Node 22 supported until April 2027. 30% faster startup. Better future-proofing. |
| TypeScript | 5.9+ | 5.5 | 5.9 is latest stable. Zod requires 5.5+. Use latest for best tooling support. |
| Design Token Conversion | PostCSS Custom Properties | Manual CSS | Manual CSS overrides are brittle. PostCSS plugins enable automated, repeatable transformation. |

**Confidence:** HIGH - Alternatives verified via official documentation and release timelines.

---

## Installation

### Core Next.js + shadcn/ui Setup
```bash
# 1. Create Next.js project
npx create-next-app@latest shadcn-tabler-demo --typescript --tailwind --eslint --app
cd shadcn-tabler-demo

# 2. Initialize shadcn/ui (generates components.json, lib/utils.ts, CSS variables)
npx shadcn-ui@latest init

# 3. Add shadcn components
npx shadcn-ui@latest add button card input label dialog table
```

### MCP Server Setup
```bash
# Navigate to MCP server directory
mkdir mcp-server && cd mcp-server
npm init -y

# Install MCP SDK and dependencies
npm install @modelcontextprotocol/sdk zod

# Dev dependencies
npm install -D typescript @types/node tsx

# TypeScript config (strict mode, NodeNext modules)
npx tsc --init --strict --module NodeNext --moduleResolution NodeNext --target ES2022
```

### Development Tools
```bash
# ESLint + Prettier (run in Next.js project root)
npm install -D prettier eslint-config-prettier @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

### Design Token Transformation
```bash
# PostCSS plugins for CSS variable transformation
npm install -D postcss postcss-custom-properties
```

### Optional: Tabler Icons
```bash
# If using Tabler Icons instead of Lucide
npm install @tabler/icons-react
```

---

## TypeScript Configuration (MCP Server)

**Recommended tsconfig.json for MCP Server:**
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

**Key Settings:**
- `"strict": true` — Required for Zod type inference
- `"module": "NodeNext"` — ESM support for modern Node.js
- `"moduleResolution": "NodeNext"` — Resolve .js extensions correctly

**Confidence:** HIGH - Verified via MCP server best practices and TypeScript 5.9 documentation.

---

## Sources

### Official Documentation
- [Next.js 15 Release](https://nextjs.org/blog/next-15)
- [Next.js Upgrading to v15](https://nextjs.org/docs/app/guides/upgrading/version-15)
- [shadcn/ui Installation - Next.js](https://ui.shadcn.com/docs/installation/next)
- [shadcn/ui CLI Documentation](https://ui.shadcn.com/docs/cli)
- [Tailwind CSS v4.0 Release](https://tailwindcss.com/blog/tailwindcss-v4)
- [Tailwind CSS Theme Variables](https://tailwindcss.com/docs/theme)
- [Model Context Protocol TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [@modelcontextprotocol/sdk on npm](https://www.npmjs.com/package/@modelcontextprotocol/sdk)
- [Radix UI February 2026 Changelog](https://ui.shadcn.com/docs/changelog/2026-02-radix-ui)
- [Bootstrap 5.3 CSS Variables](https://getbootstrap.com/docs/5.3/customize/css-variables/)
- [TypeScript 5.9 Release Notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-9.html)
- [Node.js Releases](https://nodejs.org/en/about/previous-releases)
- [Zod Documentation](https://zod.dev/)

### Community Resources & Best Practices
- [Claude Code Skills Guide (Anthropic)](https://code.claude.com/docs/en/skills)
- [Skill Authoring Best Practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Claude Skills and CLAUDE.md Guide (2026)](https://www.gend.co/blog/claude-skills-claude-md-guide)
- [Writing a Good CLAUDE.md](https://www.humanlayer.dev/blog/writing-a-good-claude-md)
- [MCP Server TypeScript Guide (2026)](https://noqta.tn/en/tutorials/build-mcp-server-typescript-2026)
- [shadcn UI Complete Guide (2026)](https://designrevision.com/blog/shadcn-ui-guide)
- [Tailwind CSS 4 @theme Guide (2025)](https://medium.com/@sureshdotariya/tailwind-css-4-theme-the-future-of-design-tokens-at-2025-guide-48305a26af06)
- [Tailwind Design Tokens Complete Guide (2025)](https://nicolalazzari.ai/articles/integrating-design-tokens-with-tailwind-css)
- [Class Variance Authority Docs](https://cva.style/docs)
- [Next.js + React 19 Full-Stack Guide](https://medium.com/@genildocs/next-js-15-react-19-full-stack-implementation-guide-4ba0978fa0e5)
- [Node.js LTS Explained (2025 Guide)](https://jesuspaz.com/articles/node-lts-versioning-explained)
- [PostCSS Custom Properties Plugin](https://github.com/postcss/postcss-custom-properties)
- [ESLint + Prettier + TypeScript Configuration (2026)](https://medium.com/@osmion/prettier-eslint-configuration-that-actually-works-without-the-headaches-a8506b710d21)

### Package Versions Verified
- [@modelcontextprotocol/sdk v1.26.0](https://www.npmjs.com/package/@modelcontextprotocol/sdk)
- [Zod v4.3.6](https://github.com/colinhacks/zod/releases)
- [@tabler/icons v3.36.1](https://github.com/tabler/tabler-icons/releases)
- [class-variance-authority v0.7.1](https://www.npmjs.com/package/class-variance-authority)

---

## Stack Summary

**Core Technologies:**
- **Framework:** Next.js 15.1+ with App Router (React 19, TypeScript 5.9, Node.js 22.x LTS)
- **Styling:** Tailwind CSS v4 (CSS-first @theme) + shadcn/ui (Radix primitives)
- **Claude Integration:** MCP Server (@modelcontextprotocol/sdk 1.26.0 + Zod 4.3.6) + SKILL.md
- **Design Tokens:** PostCSS Custom Properties for Tailwind→Bootstrap/Tabler variable transformation
- **Icons:** @tabler/icons 3.36.1 (5,900+ MIT icons)
- **Tooling:** ESLint + Prettier + TypeScript strict mode

**Overall Confidence:** HIGH for individual technologies. MEDIUM for design system transformation (novel integration, needs phase-specific research).

**Production Readiness:** All core technologies are stable and production-ready for 2026. MCP SDK v1.x is stable (v2 expected Q1-Q2 2026, but v1.x supported for 6mo after).

**Key Decision:** Use Tailwind v4's @theme directive for design token definition. This CSS-first approach makes it easier to map Tabler/Bootstrap variables than v3's JavaScript config.
