# Tabler to shadcn Token Mapping Reference

Complete reference for the 3-layer CSS variable system mapping Tabler v1.4 design tokens to shadcn components.

## Architecture Overview

The theming system uses a 3-layer architecture to maintain separation of concerns:

1. **Layer 1: Tabler Primitives** (`--tabler-*`) - Raw values extracted from Tabler source
2. **Layer 2: Semantic Meanings** (`--surface-*`, `--text-*`, `--interactive-*`, `--border-*`) - Intent-based tokens
3. **Layer 3: shadcn Aliases** (`--background`, `--primary`, etc.) - shadcn-compatible variables

**Variable depth limit:** Maximum 3 levels deep. Example chain:
```
--background → var(--surface-page) → var(--tabler-gray-50) → #f9fafb
```

## Usage Guidelines

### When to use each layer

- **Layer 1 (Primitives)**: Rarely. Only for edge cases requiring specific Tabler color shades.
- **Layer 2 (Semantic)**: Recommended. Use semantic tokens for custom components (`--surface-card`, `--text-primary`, etc.).
- **Layer 3 (shadcn)**: Always for shadcn components. These maintain compatibility with shadcn component library.

### Best Practices

1. **Prefer semantic over primitives**: Use `--text-primary` instead of `--tabler-gray-900`
2. **Use shadcn aliases in components**: shadcn components expect `--background`, `--foreground`, etc.
3. **Add new semantic tokens**: If you need a new use case, add to Layer 2 instead of using Layer 1 directly

## Complete Token Mapping Tables

### Colors - Primary & Status

| Layer 1 (Tabler Primitive) | Layer 2 (Semantic) | Layer 3 (shadcn Alias) | Value (Light) | Value (Dark) |
|---|---|---|---|---|
| `--tabler-primary` #066fd1 | `--interactive-primary` | `--primary` | #066fd1 | #066fd1 |
| `--tabler-white` #ffffff | `--text-on-primary` | `--primary-foreground` | #ffffff | #ffffff |
| `--tabler-danger` #d63939 | `--interactive-danger` | `--destructive` | #d63939 | #d63939 |
| `--tabler-white` #ffffff | `--text-on-danger` | `--destructive-foreground` | #ffffff | #ffffff |
| `--tabler-success` #2fb344 | `--interactive-success` | - | #2fb344 | #2fb344 |
| `--tabler-warning` #f59f00 | `--interactive-warning` | - | #f59f00 | #f59f00 |
| `--tabler-info` #4299e1 | `--interactive-info` | - | #4299e1 | #4299e1 |

### Colors - Surfaces

| Layer 1 (Tabler Primitive) | Layer 2 (Semantic) | Layer 3 (shadcn Alias) | Value (Light) | Value (Dark) |
|---|---|---|---|---|
| `--tabler-gray-50` | `--surface-page` | `--background` | #f9fafb | #030712 |
| `--tabler-gray-900` | `--text-primary` | `--foreground` | #111827 | #e5e7eb |
| `--tabler-white` | `--surface-card` | `--card` | #ffffff | #111827 |
| `--tabler-gray-900` | `--text-primary` | `--card-foreground` | #111827 | #e5e7eb |
| `--tabler-white` | `--surface-elevated` | `--popover` | #ffffff | #111827 |
| `--tabler-gray-900` | `--text-primary` | `--popover-foreground` | #111827 | #e5e7eb |
| `--tabler-gray-100` | `--surface-secondary` | `--secondary` | #f3f4f6 | #1f2937 |
| `--tabler-gray-900` | `--text-primary` | `--secondary-foreground` | #111827 | #e5e7eb |
| `--tabler-gray-100` | `--surface-secondary` | `--muted` | #f3f4f6 | #1f2937 |
| `--tabler-gray-500` | `--text-secondary` | `--muted-foreground` | #6b7280 | #9ca3af |
| `--tabler-gray-100` | `--surface-hover` | `--accent` | #f3f4f6 | #1f2937 |
| `--tabler-gray-900` | `--text-primary` | `--accent-foreground` | #111827 | #e5e7eb |
| `--tabler-gray-200` | `--border-default` | `--border` | #e5e7eb | #374151 |
| `--tabler-gray-200` | `--border-default` | `--input` | #e5e7eb | #374151 |
| `--tabler-primary` | `--interactive-primary` | `--ring` | #066fd1 | #066fd1 |

**Note:** `--input` in shadcn is used for input *border* color, not input background. Input background comes from `bg-transparent` (inherits page background).

### Colors - Text

| Layer 1 (Tabler Primitive) | Layer 2 (Semantic) | Layer 3 (shadcn Alias) | Value (Light) | Value (Dark) |
|---|---|---|---|---|
| `--tabler-gray-900` | `--text-primary` | `--foreground` | #111827 | #e5e7eb |
| `--tabler-gray-500` | `--text-secondary` | `--muted-foreground` | #6b7280 | #9ca3af |
| `--tabler-gray-400` | `--text-muted` | - | #9ca3af | #9ca3af |
| `--tabler-white` | `--text-on-primary` | `--primary-foreground` | #ffffff | #ffffff |
| `--tabler-white` | `--text-on-success` | - | #ffffff | #ffffff |
| `--tabler-white` | `--text-on-danger` | `--destructive-foreground` | #ffffff | #ffffff |
| `--tabler-white` | `--text-on-warning` | - | #ffffff | #ffffff |
| `--tabler-white` | `--text-on-dark` | - | #ffffff | #ffffff |

### Colors - Borders

| Layer 1 (Tabler Primitive) | Layer 2 (Semantic) | Layer 3 (shadcn Alias) | Value (Light) | Value (Dark) |
|---|---|---|---|---|
| `--tabler-gray-200` | `--border-default` | `--border`, `--input` | #e5e7eb | #374151 |
| `--tabler-gray-100` | `--border-subtle` | - | #f3f4f6 | #1f2937 |
| `--tabler-gray-300` | `--border-strong` | - | #d1d5db | #4b5563 |
| `--tabler-gray-700` | `--border-on-dark` | - | #374151 | #374151 |
| `--tabler-primary` | `--interactive-primary` | `--ring` | #066fd1 | #066fd1 |

### Colors - Extended Palette (Layer 1 only)

Tabler provides 12 extended color families as Layer 1 primitives.

| Variable | Value | Usage |
|---|---|---|
| `--tabler-blue` | #066fd1 | Primary brand blue |
| `--tabler-azure` | #4299e1 | Info, lighter blue |
| `--tabler-indigo` | #4263eb | Accent |
| `--tabler-purple` | #ae3ec9 | Charts, badges |
| `--tabler-pink` | #d6336c | Charts, badges |
| `--tabler-red` | #d63939 | Danger/destructive |
| `--tabler-orange` | #f76707 | Charts, accents |
| `--tabler-yellow` | #f59f00 | Warning |
| `--tabler-lime` | #74b816 | Status indicators |
| `--tabler-green` | #2fb344 | Success |
| `--tabler-teal` | #0ca678 | Status indicators |
| `--tabler-cyan` | #17a2b8 | Status indicators |

### Colors - Grayscale (Layer 1 only)

| Variable | Value | Notes |
|---|---|---|
| `--tabler-gray-50` | #f9fafb | Lightest — page background |
| `--tabler-gray-100` | #f3f4f6 | Hover/secondary surfaces |
| `--tabler-gray-200` | #e5e7eb | Default borders |
| `--tabler-gray-300` | #d1d5db | Strong borders |
| `--tabler-gray-400` | #9ca3af | Muted text |
| `--tabler-gray-500` | #6b7280 | Secondary text |
| `--tabler-gray-600` | #4b5563 | Dark mode strong border |
| `--tabler-gray-700` | #374151 | Dark mode default border |
| `--tabler-gray-800` | #1f2937 | Dark mode surfaces |
| `--tabler-gray-900` | #111827 | Primary text, dark mode cards |
| `--tabler-gray-950` | #030712 | Darkest — dark mode background |

### Typography

| Layer 1 (Tabler Primitive) | Value | Notes |
|---|---|---|
| `--tabler-font-sans` | 'Inter Var', Inter, -apple-system, sans-serif | Primary font stack |
| `--tabler-font-monospace` | Monaco, Consolas, 'Liberation Mono', monospace | Code font |
| `--tabler-font-size-base` | 0.875rem (14px) | Body text — smaller than browser default |
| `--tabler-font-size-xs` | 0.75rem (12px) | Extra small |
| `--tabler-font-size-sm` | 0.875rem (14px) | Small (same as base) |
| `--tabler-font-size-md` | 1rem (16px) | Medium |
| `--tabler-font-size-lg` | 1.25rem (20px) | Large |
| `--tabler-font-size-xl` | 1.5rem (24px) | Extra large |
| `--tabler-font-size-2xl` | 1.75rem (28px) | 2x large |
| `--tabler-font-size-3xl` | 2rem (32px) | 3x large |
| `--tabler-line-height-base` | 1.4285714286 | Body line-height |
| `--tabler-line-height-sm` | 1.1428571429 | Tight (headings h1-h2) |
| `--tabler-line-height-lg` | 1.7142857143 | Loose |
| `--tabler-font-weight-light` | 300 | |
| `--tabler-font-weight-normal` | 400 | |
| `--tabler-font-weight-medium` | 500 | |
| `--tabler-font-weight-bold` | 600 | Headings |
| `--tabler-font-weight-black` | 700 | |

### Typography - Headings

Sizes derived from `$font-size-base (0.875rem) * $multiplier`.

| Element | Font Size | Line Height | Font Weight | Notes |
|---|---|---|---|---|
| h1 | 2.1875rem (35px) | 1.1428571429 | 600 | base * 2.5 |
| h2 | 1.53125rem (24.5px) | 1.1428571429 | 600 | base * 1.75 |
| h3 | 1.09375rem (17.5px) | 1.4285714286 | 600 | base * 1.25 |
| h4 | 0.875rem (14px) | 1.4285714286 | 600 | base * 1 |
| h5 | 0.765625rem (12.25px) | 1.4285714286 | 600 | base * 0.875 |
| h6 | 0.65625rem (10.5px) | 1.4285714286 | 600 | base * 0.75 |

### Spacing

| Variable | Value | Tailwind Equivalent | Notes |
|---|---|---|---|
| `--tabler-spacer-0` | 0 | spacing-0 | |
| `--tabler-spacer-1` | 0.25rem (4px) | spacing-1 | |
| `--tabler-spacer-2` | 0.5rem (8px) | spacing-2 | |
| `--tabler-spacer-3` | 1rem (16px) | spacing-4 | |
| `--tabler-spacer-4` | 1.5rem (24px) | spacing-6 | |
| `--tabler-spacer-5` | 2rem (32px) | spacing-8 | |
| `--tabler-spacer-6` | 2.5rem (40px) | spacing-10 | |
| `--tabler-spacer-7` | 3rem (48px) | spacing-12 | |
| `--tabler-spacer-8` | 4rem (64px) | spacing-16 | |

**Note:** Tabler spacing doesn't map 1:1 to Tailwind spacing scale.

### Border Radius

| Layer 1 (Tabler Primitive) | Layer 3 (shadcn Alias) | Value | Tailwind Class |
|---|---|---|---|
| `--tabler-border-radius-sm` | `--radius-sm` | 4px | rounded-sm |
| `--tabler-border-radius` | `--radius` | 6px | rounded (default) |
| `--tabler-border-radius-md` | `--radius-md` | 6px | rounded-md |
| `--tabler-border-radius-lg` | `--radius-lg` | 8px | rounded-lg |
| `--tabler-border-radius-pill` | - | 100rem | rounded-full |

**Default radius:** shadcn components use `--radius` (6px) via `calc(var(--radius) - 2px)` pattern.

### Border Width

| Variable | Value | Notes |
|---|---|---|
| `--tabler-border-width` | 1px | Default border width |
| `--tabler-border-width-wide` | 2px | Emphasized borders |

### Shadows

| Layer 1 (Tabler Primitive) | Value | Usage |
|---|---|---|
| `--tabler-shadow-sm` | 0 1px 3px 0 rgba(18,18,23,0.1), 0 1px 2px 0 rgba(18,18,23,0.06) | Subtle elevation |
| `--tabler-shadow` | rgba(18,18,23,0.04) 0 2px 4px 0 | Default shadow |
| `--tabler-shadow-md` | 0 4px 6px -1px rgba(18,18,23,0.1), 0 2px 4px -1px rgba(18,18,23,0.06) | Medium elevation |
| `--tabler-shadow-lg` | 0 10px 15px -3px rgba(18,18,23,0.1), 0 4px 6px -2px rgba(18,18,23,0.05) | High elevation |
| `--tabler-shadow-xl` | 0 20px 25px -5px rgba(18,18,23,0.1), 0 10px 10px -5px rgba(18,18,23,0.04) | Very high elevation |
| `--tabler-shadow-2xl` | 0 25px 50px -12px rgba(18,18,23,0.25) | Maximum elevation |
| `--tabler-shadow-border` | inset 0 0 0 1px rgba(4,32,69,0.1) | Border-like shadow |
| `--tabler-shadow-input` | 0 1px 1px rgba(18,18,23,0.06) | Input fields |
| `--tabler-shadow-card` | 0 0 4px rgba(18,18,23,0.04) | Card elevation |

### Chart Colors (Layer 3 only)

| shadcn Variable | Maps to | Value |
|---|---|---|
| `--chart-1` | `--tabler-blue` | #066fd1 |
| `--chart-2` | `--tabler-green` | #2fb344 |
| `--chart-3` | `--tabler-orange` | #f76707 |
| `--chart-4` | `--tabler-purple` | #ae3ec9 |
| `--chart-5` | `--tabler-pink` | #d6336c |

### Sidebar Colors (Layer 3 only)

| shadcn Variable | Maps to (Layer 2) | Value (Light) | Value (Dark) |
|---|---|---|---|
| `--sidebar` | `--surface-card` | #ffffff | #111827 |
| `--sidebar-foreground` | `--text-primary` | #111827 | #e5e7eb |
| `--sidebar-primary` | `--interactive-primary` | #066fd1 | #066fd1 |
| `--sidebar-primary-foreground` | `--text-on-primary` | #ffffff | #ffffff |
| `--sidebar-accent` | `--surface-hover` | #f3f4f6 | #1f2937 |
| `--sidebar-accent-foreground` | `--text-primary` | #111827 | #e5e7eb |
| `--sidebar-border` | `--border-default` | #e5e7eb | #374151 |
| `--sidebar-ring` | `--interactive-primary` | #066fd1 | #066fd1 |

## Dark Mode Behavior

Dark mode uses explicit overrides in the `.dark` selector (not algorithmic color inversion).

### Variables that change in dark mode

**Surfaces:**
- `--surface-page`: #f9fafb → #030712
- `--surface-card`: #ffffff → #111827
- `--surface-input`: #ffffff → #1f2937
- `--surface-hover`: #f3f4f6 → #1f2937
- `--surface-elevated`: #ffffff → #111827
- `--surface-secondary`: #f3f4f6 → #1f2937

**Text:**
- `--text-primary`: #111827 → #e5e7eb
- `--text-secondary`: #6b7280 → #9ca3af

**Borders:**
- `--border-default`: #e5e7eb → #374151
- `--border-subtle`: #f3f4f6 → #1f2937
- `--border-strong`: #d1d5db → #4b5563

### Variables that stay the same

**Interactive colors** (maintain brand identity):
- `--interactive-primary`: #066fd1
- `--interactive-success`: #2fb344
- `--interactive-danger`: #d63939
- `--interactive-warning`: #f59f00
- `--interactive-info`: #4299e1

**Text on colored backgrounds** (always readable):
- `--text-on-primary`: #ffffff
- `--text-on-success`: #ffffff
- `--text-on-danger`: #ffffff
- `--text-on-warning`: #ffffff

**Structural values:**
- All border radius values
- All shadow values
- All spacing values
- All typography values

## Implementation Example

### Using semantic tokens in custom components

```tsx
// Good: Using semantic Layer 2 tokens
function CustomCard() {
  return (
    <div style={{
      backgroundColor: 'var(--surface-card)',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-default)',
      borderRadius: 'var(--tabler-border-radius)',
      boxShadow: 'var(--tabler-shadow-card)',
    }}>
      Content
    </div>
  );
}
```

### Using shadcn aliases in shadcn components

```tsx
// Automatic: shadcn components use Layer 3 aliases
import { Button } from '@/components/ui/button';

// Button internally uses --primary, --primary-foreground, etc.
<Button>Click me</Button>
```

### Using primitives (edge case only)

```tsx
// Only when semantic token doesn't exist for your use case
function SpecialElement() {
  return (
    <div style={{
      backgroundColor: 'var(--tabler-azure)',
      color: 'var(--tabler-white)',
    }}>
      Special content
    </div>
  );
}
```

## Reference Files

**Source files:**
- `app/globals.css` - Complete 3-layer variable system
- `lib/tokens/tabler-extract.json` - Raw extracted Tabler tokens
- `lib/tokens/extract-tabler-tokens.cjs` - Extraction script (reproducible)

**Tabler source:**
- Tabler v1.4 SCSS variables (`_variables.scss`, `_variables-dark.scss`)

---

**Last updated:** 2026-02-17
**Tabler version:** 1.4
**shadcn version:** Latest (as of 2026-02-17)
