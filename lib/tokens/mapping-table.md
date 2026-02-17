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
| `--tabler-primary` | `--interactive-primary` | `--primary` | #066fd1 | #066fd1 |
| `--tabler-primary` | - | `--primary-foreground` | #ffffff | #ffffff |
| `--tabler-danger` | `--interactive-danger` | `--destructive` | #d63939 | #d63939 |
| `--tabler-danger` | - | `--destructive-foreground` | #ffffff | #ffffff |
| `--tabler-success` | `--interactive-success` | - | #2fb344 | #2fb344 |
| `--tabler-warning` | `--interactive-warning` | - | #f76707 | #f76707 |
| `--tabler-info` | `--interactive-info` | - | #4299e1 | #4299e1 |
| `--tabler-secondary` | - | `--secondary` | #e9ecef | #1f2937 (dark) |
| `--tabler-secondary` | - | `--secondary-foreground` | #1f2937 | #f9fafb (dark) |

### Colors - Surfaces

| Layer 1 (Tabler Primitive) | Layer 2 (Semantic) | Layer 3 (shadcn Alias) | Value (Light) | Value (Dark) |
|---|---|---|---|---|
| `--tabler-gray-50` | `--surface-page` | `--background` | #f9fafb | #030712 (dark) |
| `--tabler-gray-900` | `--text-primary` | `--foreground` | #1f2937 | #f3f4f6 (dark) |
| `--tabler-white` | `--surface-card` | `--card` | #ffffff | #111827 (dark) |
| `--tabler-gray-900` | `--text-primary` | `--card-foreground` | #1f2937 | #f3f4f6 (dark) |
| `--tabler-white` | `--surface-elevated` | `--popover` | #ffffff | #111827 (dark) |
| `--tabler-gray-900` | `--text-primary` | `--popover-foreground` | #1f2937 | #f3f4f6 (dark) |
| `--tabler-gray-100` | `--surface-input` | `--input` | #f3f4f6 | #1f2937 (dark) |
| `--tabler-gray-200` | `--surface-hover` | `--accent` | #e5e7eb | #374151 (dark) |
| `--tabler-gray-900` | `--text-primary` | `--accent-foreground` | #1f2937 | #f3f4f6 (dark) |
| `--tabler-gray-200` | `--surface-secondary` | `--muted` | #e5e7eb | #374151 (dark) |
| `--tabler-gray-600` | `--text-secondary` | `--muted-foreground` | #4b5563 | #9ca3af (dark) |

### Colors - Text

| Layer 1 (Tabler Primitive) | Layer 2 (Semantic) | Layer 3 (shadcn Alias) | Value (Light) | Value (Dark) |
|---|---|---|---|---|
| `--tabler-gray-900` | `--text-primary` | `--foreground` | #1f2937 | #f3f4f6 (dark) |
| `--tabler-gray-600` | `--text-secondary` | `--muted-foreground` | #4b5563 | #9ca3af (dark) |
| `--tabler-gray-500` | `--text-muted` | - | #6b7280 | #6b7280 |
| `--tabler-white` | `--text-on-primary` | - | #ffffff | #ffffff |
| `--tabler-white` | `--text-on-success` | - | #ffffff | #ffffff |
| `--tabler-white` | `--text-on-danger` | - | #ffffff | #ffffff |
| `--tabler-white` | `--text-on-warning` | - | #ffffff | #ffffff |
| `--tabler-gray-100` | `--text-on-dark` | - | #f3f4f6 | #f3f4f6 |

### Colors - Borders

| Layer 1 (Tabler Primitive) | Layer 2 (Semantic) | Layer 3 (shadcn Alias) | Value (Light) | Value (Dark) |
|---|---|---|---|---|
| `--tabler-gray-300` | `--border-default` | `--border` | #d1d5db | #374151 (dark) |
| `--tabler-gray-200` | `--border-subtle` | - | #e5e7eb | #1f2937 (dark) |
| `--tabler-gray-400` | `--border-strong` | - | #9ca3af | #4b5563 (dark) |
| `--tabler-gray-600` | `--border-on-dark` | - | #4b5563 | #4b5563 |
| `--tabler-primary` | - | `--ring` | #066fd1 | #066fd1 |

### Colors - Extended Palette (Layer 1 only)

Tabler provides 12 extended color families. These are available as Layer 1 primitives only.

| Color Family | Shades Available | Example Usage |
|---|---|---|
| Blue | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-blue-500`: #4299e1 |
| Azure | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-azure-500`: #45aaf2 |
| Indigo | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-indigo-500`: #6574cd |
| Purple | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-purple-500`: #a55eea |
| Pink | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-pink-500`: #ec4899 |
| Red | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-red-500`: #ef4444 |
| Orange | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-orange-500`: #f76707 |
| Yellow | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-yellow-500`: #f59f00 |
| Lime | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-lime-500`: #74b816 |
| Green | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-green-500`: #2fb344 |
| Teal | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-teal-500`: #0ca678 |
| Cyan | 100, 200, 300, 400, 500, 600, 700, 800, 900 | `--tabler-cyan-500`: #17a2b8 |

### Colors - Grayscale (Layer 1 only)

| Variable | Value | Notes |
|---|---|---|
| `--tabler-gray-50` | #f9fafb | Lightest |
| `--tabler-gray-100` | #f3f4f6 | |
| `--tabler-gray-200` | #e5e7eb | |
| `--tabler-gray-300` | #d1d5db | |
| `--tabler-gray-400` | #9ca3af | |
| `--tabler-gray-500` | #6b7280 | Mid-point |
| `--tabler-gray-600` | #4b5563 | |
| `--tabler-gray-700` | #374151 | |
| `--tabler-gray-800` | #1f2937 | |
| `--tabler-gray-900` | #111827 | |
| `--tabler-gray-950` | #030712 | Darkest |

### Typography

| Layer 1 (Tabler Primitive) | Value | Notes |
|---|---|---|
| `--tabler-font-sans` | Inter, system-ui, -apple-system, sans-serif | Primary font stack |
| `--tabler-font-monospace` | ui-monospace, SFMono-Regular, Menlo, monospace | Code font |
| `--tabler-font-size-base` | 0.875rem (14px) | Body text - smaller than browser default |
| `--tabler-font-size-75` | 0.65625rem | Extra small |
| `--tabler-font-size-sm` | 0.765625rem | Small |
| `--tabler-font-size-lg` | 0.984375rem | Large |
| `--tabler-font-size-100` | 0.875rem | Same as base |
| `--tabler-font-size-200` | 1.09375rem | |
| `--tabler-font-size-300` | 1.53125rem | |
| `--tabler-font-size-400` | 2.1875rem | |
| `--tabler-font-size-500` | 3.0625rem | |
| `--tabler-font-size-600` | 4.375rem | |
| `--tabler-font-size-700` | 6.125rem | Largest |
| `--tabler-line-height-base` | 1.4285714286 | Body line-height |
| `--tabler-line-height-sm` | 1.142857143 | Tight |
| `--tabler-line-height-lg` | 1.428571429 | Loose |
| `--tabler-font-weight-light` | 300 | |
| `--tabler-font-weight-normal` | 400 | |
| `--tabler-font-weight-medium` | 500 | |
| `--tabler-font-weight-semibold` | 600 | |
| `--tabler-font-weight-bold` | 700 | |

### Typography - Headings

| Variable | Font Size | Line Height | Notes |
|---|---|---|---|
| `--tabler-h1-font-size` | 2.1875rem | 1.142857143 | h1 |
| `--tabler-h2-font-size` | 1.53125rem | 1.142857143 | h2 |
| `--tabler-h3-font-size` | 1.09375rem | 1.428571429 | h3 |
| `--tabler-h4-font-size` | 0.875rem | 1.428571429 | h4 |
| `--tabler-h5-font-size` | 0.765625rem | 1.428571429 | h5 |
| `--tabler-h6-font-size` | 0.65625rem | 1.428571429 | h6 |

All headings use `font-weight: 600` (semibold).

### Spacing

| Variable | Value | Tailwind Equivalent | Notes |
|---|---|---|---|
| `--tabler-spacer-0` | 0 | spacing-0 | |
| `--tabler-spacer-1` | 0.25rem (4px) | spacing-1 | |
| `--tabler-spacer-2` | 0.5rem (8px) | spacing-2 | |
| `--tabler-spacer-3` | 1rem (16px) | spacing-4 | |
| `--tabler-spacer-4` | 1.5rem (24px) | spacing-6 | |
| `--tabler-spacer-5` | 2rem (32px) | spacing-8 | |
| `--tabler-spacer-6` | 3rem (48px) | spacing-12 | |
| `--tabler-spacer-7` | 4rem (64px) | spacing-16 | |
| `--tabler-spacer-8` | 8rem (128px) | spacing-32 | |

**Note:** Tabler spacing doesn't map 1:1 to Tailwind spacing scale. These are Tabler-specific values.

### Border Radius

| Layer 1 (Tabler Primitive) | Layer 3 (shadcn Alias) | Value | Tailwind Class |
|---|---|---|---|
| `--tabler-border-radius-sm` | - | 4px | rounded-sm |
| `--tabler-border-radius` | `--radius` | 6px | rounded (default) |
| `--tabler-border-radius-md` | - | 6px | rounded-md |
| `--tabler-border-radius-lg` | - | 8px | rounded-lg |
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
| `--tabler-shadow-sm` | 0 1px 2px rgba(0,0,0,0.05) | Subtle elevation |
| `--tabler-shadow` | 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06) | Default shadow |
| `--tabler-shadow-md` | 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06) | Medium elevation |
| `--tabler-shadow-lg` | 0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05) | High elevation |
| `--tabler-shadow-xl` | 0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04) | Very high elevation |
| `--tabler-shadow-2xl` | 0 25px 50px rgba(0,0,0,0.25) | Maximum elevation |
| `--tabler-shadow-border` | 0 0 0 1px rgba(0,0,0,0.05) | Border-like shadow |
| `--tabler-shadow-input` | 0 1px 2px rgba(0,0,0,0.05) | Input fields |
| `--tabler-shadow-card` | 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06) | Card elevation |
| `--tabler-shadow-card-hover` | 0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06) | Card hover state |
| `--tabler-shadow-dropdown` | 0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05) | Dropdowns, popovers |

### Chart Colors (Layer 3 only)

shadcn provides chart color tokens mapped to Tabler extended colors.

| shadcn Variable | Maps to | Value |
|---|---|---|
| `--chart-1` | `--tabler-blue-500` | #4299e1 |
| `--chart-2` | `--tabler-green-500` | #2fb344 |
| `--chart-3` | `--tabler-yellow-500` | #f59f00 |
| `--chart-4` | `--tabler-purple-500` | #a55eea |
| `--chart-5` | `--tabler-orange-500` | #f76707 |

### Sidebar Colors (Layer 3 only)

shadcn sidebar components use dedicated tokens.

| shadcn Variable | Maps to | Value (Light) | Value (Dark) |
|---|---|---|---|
| `--sidebar-background` | `--surface-card` | #ffffff | #111827 (dark) |
| `--sidebar-foreground` | `--text-primary` | #1f2937 | #f3f4f6 (dark) |
| `--sidebar-primary` | `--interactive-primary` | #066fd1 | #066fd1 |
| `--sidebar-primary-foreground` | `--text-on-primary` | #ffffff | #ffffff |
| `--sidebar-accent` | `--surface-hover` | #e5e7eb | #374151 (dark) |
| `--sidebar-accent-foreground` | `--text-primary` | #1f2937 | #f3f4f6 (dark) |
| `--sidebar-border` | `--border-default` | #d1d5db | #374151 (dark) |
| `--sidebar-ring` | `--interactive-primary` | #066fd1 | #066fd1 |

## Dark Mode Behavior

Dark mode uses explicit overrides in the `.dark` selector (not algorithmic color inversion).

### Variables that change in dark mode

**Surfaces:**
- `--surface-page`: #f9fafb → #030712
- `--surface-card`: #ffffff → #111827
- `--surface-input`: #f3f4f6 → #1f2937
- `--surface-hover`: #e5e7eb → #374151
- `--surface-elevated`: #ffffff → #111827
- `--surface-secondary`: #e5e7eb → #374151

**Text:**
- `--text-primary`: #1f2937 → #f3f4f6
- `--text-secondary`: #4b5563 → #9ca3af

**Borders:**
- `--border-default`: #d1d5db → #374151
- `--border-subtle`: #e5e7eb → #1f2937
- `--border-strong`: #9ca3af → #4b5563

### Variables that stay the same

**Interactive colors** (maintain brand identity):
- `--interactive-primary`: #066fd1
- `--interactive-success`: #2fb344
- `--interactive-danger`: #d63939
- `--interactive-warning`: #f76707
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
      backgroundColor: 'var(--tabler-blue-100)', // Light blue background
      color: 'var(--tabler-blue-900)', // Dark blue text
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
