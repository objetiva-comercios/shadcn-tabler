# shadcn-tabler

Transform all [shadcn/ui](https://ui.shadcn.com/) components to look identical to [Tabler UI](https://tabler.io/) — same colors, typography, spacing, borders, and shadows — while keeping full shadcn functionality and API intact.

## What is this?

A complete toolkit for developers who want shadcn's composability with Tabler's polished admin look. Instead of choosing between two UI systems, you get the best of both: Radix-powered accessible components styled with Tabler's clean aesthetic.

The project provides:

- **CSS Theme System** — 3-layer variable mapping that bridges Tabler design tokens to shadcn
- **59 Transformed Components** — every shadcn component restyled to match Tabler pixel-for-pixel
- **MCP Server** — 3 automated tools + 65 resources for AI-assisted transformations
- **Claude Code Skill** — behavioral directives that guide component transformation workflows
- **CLI Toolkit** — migrate entire projects, generate docs, run visual diffs
- **Admin Dashboard Demo** — 4-page Next.js admin proving it all works together

## Quick Start

```bash
# Clone
git clone https://github.com/objetiva-comercios/shadcn-tabler.git
cd shadcn-tabler

# Install
npm install

# Run
npm run dev
```

Open [http://localhost:3210](http://localhost:3210) in your browser.

## Usage

### As a reference project

Browse the demo pages to see Tabler-styled shadcn components in action:

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Visual token validation — typography, colors, buttons, inputs, tables, cards |
| **Component Showcase** | `/showcase` | All 46 installable component families rendered for visual regression |
| **Dashboard** | `/overview` | Admin with stat cards, Recharts charts, activity feed |
| **Customers** | `/customers` | TanStack Table with sorting, filtering, pagination, row selection |
| **Revenue** | `/revenue` | Analytics with 3 chart types and monthly breakdown table |
| **Settings** | `/settings` | React Hook Form + Zod validated forms, switches, danger zone |

### As a migration tool

Transform an existing shadcn project:

```bash
# Migrate all shadcn components in a project
npx shadcn-tabler migrate --project ./my-project

# Generate component documentation
npx shadcn-tabler docs --output ./docs

# Visual before/after comparison
npx shadcn-tabler diff --url http://localhost:3000
```

### As an AI-assisted workflow (Claude Code)

1. Install the MCP server (configured via `.mcp.json`)
2. The Claude Code Skill auto-activates when editing files in `components/ui/`
3. AI queries transformation rules from the MCP server and applies Tabler styling

```
# Available MCP tools:
transform-component  — Apply Tabler transformation to a shadcn component
query-aesthetic      — Get the full transformation spec for a component
map-tokens           — Convert a Tabler CSS variable to its Tailwind class
```

## Architecture

### 3-Layer CSS Variable System

The core innovation. Three layers bridge Tabler's Bootstrap-based design system to shadcn's Tailwind CSS variables:

```
Layer 1: Tabler Primitives       --tabler-primary: #066fd1
             ↓
Layer 2: Semantic Meanings        --interactive-default: var(--tabler-primary)
             ↓
Layer 3: shadcn Aliases           --primary: var(--interactive-default)
```

- **Layer 1** (`--tabler-*`) — Raw values extracted from Tabler source: colors, fonts, spacing, borders, shadows
- **Layer 2** (`--surface-*`, `--text-*`, `--interactive-*`) — Intent-based tokens: page surface, primary text, interactive color
- **Layer 3** (`--background`, `--primary`, `--card`, etc.) — shadcn-compatible variables consumed by components. Light/dark handled here

### Transformation Patterns

All 59 shadcn components are restyled. Key changes:

| Property | shadcn Default | Tabler Style |
|----------|---------------|--------------|
| Card border-radius | `rounded-xl` (12px) | `rounded-lg` (8px) |
| Button/input height | `h-10` (40px) | `h-9` (36px) |
| Shadows | `shadow-sm` | `shadow` (Tabler subtle) |
| Input background | `bg-transparent` | `bg-white` / `dark:bg-input` |
| Card padding | `px-6` (24px) | `px-5` (20px) |
| Table headers | Normal text | `uppercase text-xs tracking-wide text-muted-foreground bg-muted/30` |
| Table cells | `p-2` (8px) | `px-5 py-3` (20px/12px) |
| Body text | gray-900 | gray-700 with `letter-spacing: -0.011em` |

### Component API

No component APIs are modified. All original shadcn props, variants, and accessibility features remain intact. Only visual classes change.

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | [Next.js 16](https://nextjs.org/) with App Router, TypeScript |
| Components | [shadcn/ui](https://ui.shadcn.com/) — 59 transformed components |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) with `@theme inline` |
| Design Source | [Tabler UI v1.4](https://tabler.io/) design tokens |
| Charts | [Recharts](https://recharts.org/) |
| Tables | [TanStack Table v8](https://tanstack.com/table) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Font | [Inter](https://rsms.me/inter/) via `next/font` (weights 300-700) |
| Theme | Light/Dark with [next-themes](https://github.com/pacocoursey/next-themes) |
| Visual Testing | [Playwright](https://playwright.dev/) — 141 baselines across 3 viewports |

## Project Structure

```
shadcn-tabler/
├── app/
│   ├── globals.css               # 3-layer CSS variable system (Tabler → semantic → shadcn)
│   ├── layout.tsx                # Root layout (Inter font, ThemeProvider, FOUC prevention)
│   ├── page.tsx                  # Visual token validation page
│   ├── (dashboard)/              # Admin dashboard route group
│   │   ├── layout.tsx            # Dashboard shell (sidebar + navbar)
│   │   ├── overview/page.tsx     # Stat cards, charts, activity feed
│   │   ├── customers/page.tsx    # TanStack Table with sorting/filtering/pagination
│   │   ├── revenue/page.tsx      # Analytics charts + breakdown table
│   │   └── settings/page.tsx     # React Hook Form + Zod validated forms
│   └── showcase/                 # Component showcase for visual regression
│       ├── page.tsx              # 46 component families rendered
│       └── layout.tsx            # Vanilla mode toggle (CSS variable override)
├── components/
│   ├── ui/                       # 59 shadcn components with Tabler aesthetic
│   ├── dashboard/                # Admin-specific components
│   │   ├── app-sidebar.tsx       # Sidebar navigation with SidebarProvider
│   │   ├── dashboard-navbar.tsx  # Top navbar with theme toggle
│   │   ├── breadcrumb-nav.tsx    # Dynamic breadcrumbs
│   │   ├── data-table.tsx        # Reusable DataTable (TanStack + shadcn Table)
│   │   └── stat-card.tsx         # Metric card with trend badges
│   └── theme-toggle.tsx          # Light/dark mode switch
├── lib/
│   ├── utils.ts                  # cn() utility (clsx + tailwind-merge)
│   ├── tokens/                   # Design token extraction
│   │   ├── tabler-extract.json   # All Tabler tokens extracted from source
│   │   ├── mapping-table.md      # Complete Tabler → shadcn variable mapping
│   │   └── extract-tabler-tokens.cjs  # Token extraction script
│   └── mock-data/                # Demo data
│       ├── customers.ts          # Customer records for table demo
│       ├── revenue.ts            # Monthly revenue for chart demo
│       └── activity.ts           # Activity feed entries
├── .claude/
│   └── skills/tabler/            # Claude Code Skill
│       ├── SKILL.md              # Transformation workflow + MCP integration
│       └── references/           # Detailed transformation docs
│           ├── token-mapping.md          # CSS variable mapping reference
│           ├── transformation-patterns.md # Per-component transformation rules
│           └── universal-patterns.md     # Fallback rules for unlisted components
├── tests/
│   └── visual/
│       ├── components.spec.ts    # Playwright visual regression tests
│       └── components.spec.ts-snapshots/  # 141 baseline PNGs (3 viewports)
├── CLAUDE.md                     # Project-level AI directives (auto-activate Tabler styling)
├── .mcp.json                     # MCP server configuration
├── playwright.config.ts          # Visual regression test config
├── postcss.config.mjs            # Tailwind v4 PostCSS setup
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

## Features

### Transformed Components (59)

Every shadcn/ui component is restyled:

**Form Controls** — Button, Input, Textarea, Select, Checkbox, Radio Group, Switch, Slider, Toggle, Toggle Group, Calendar, Input OTP, Form, Label

**Data Display** — Table, Card, Badge, Avatar, Aspect Ratio, Carousel, Chart, Progress, Separator, Skeleton

**Feedback** — Alert, Alert Dialog, Dialog, Drawer, Sheet, Sonner (Toast), Tooltip, Hover Card, Popover

**Navigation** — Breadcrumb, Command, Context Menu, Dropdown Menu, Menubar, Navigation Menu, Pagination, Sidebar, Tabs

**Layout** — Accordion, Collapsible, Resizable Panel, Scroll Area

### Visual Regression Testing

141 Playwright screenshot baselines across 3 viewports (desktop 1280px, tablet 768px, mobile 576px). The showcase page at `/showcase` renders all component families with `data-testid` attributes for isolated per-component screenshots.

### Theme Switching

Light and dark modes with FOUC prevention (inline script reads localStorage before React hydration). All 59 components support both themes via the CSS variable system — no `dark:` prefixes needed in component code.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server on port 3210 |
| `npm run build` | Production build |
| `npm start` | Production server |
| `npm run lint` | ESLint check |

## Requirements

- Node.js 18+
- npm 9+

## License

MIT
