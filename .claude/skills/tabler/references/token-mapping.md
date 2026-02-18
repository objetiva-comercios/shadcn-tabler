# Tabler to shadcn Token Mapping

Complete reference for Tabler design tokens mapped to shadcn CSS variables and Tailwind utility classes. Source of truth: `app/globals.css` (3-layer variable system).

**MCP alternative:** For single-token resolution during a transformation, call `map-tokens` from the `shadcn-tabler-mcp` server instead of reading this file. This file is for offline bulk lookup or when MCP is unavailable.

## Border Radius

| Tabler Primitive | shadcn Alias | Value | Tailwind Class |
|---|---|---|---|
| `--tabler-border-radius-sm` | `--radius-sm` | 4px | `rounded-sm` |
| `--tabler-border-radius` | `--radius` | 6px | `rounded` (default) |
| `--tabler-border-radius-md` | `--radius-md` | 6px | `rounded-md` |
| `--tabler-border-radius-lg` | `--radius-lg` | 8px | `rounded-lg` |
| `--tabler-border-radius-pill` | — | 100rem | `rounded-full` |

**Usage rule:** Buttons/cards → `rounded-sm` (4px). Form controls (inputs, selects, textareas) → `rounded-md` (6px). Pills/badges → `rounded-full` (keep).

## Shadows

| Tabler Primitive | Value | Usage |
|---|---|---|
| `--tabler-shadow-sm` | `0 1px 3px 0 rgba(18,18,23,0.1), 0 1px 2px 0 rgba(18,18,23,0.06)` | Subtle elevation |
| `--tabler-shadow` | `rgba(18,18,23,0.04) 0 2px 4px 0` | Default shadow (cards) |
| `--tabler-shadow-md` | `0 4px 6px -1px rgba(18,18,23,0.1), 0 2px 4px -1px rgba(18,18,23,0.06)` | Medium elevation |
| `--tabler-shadow-lg` | `0 10px 15px -3px rgba(18,18,23,0.1), 0 4px 6px -2px rgba(18,18,23,0.05)` | High elevation (dialogs) |
| `--tabler-shadow-xl` | `0 20px 25px -5px rgba(18,18,23,0.1), 0 10px 10px -5px rgba(18,18,23,0.04)` | Very high elevation |
| `--tabler-shadow-2xl` | `0 25px 50px -12px rgba(18,18,23,0.25)` | Maximum elevation |
| `--tabler-shadow-border` | `inset 0 0 0 1px rgba(4,32,69,0.1)` | Border-like shadow |
| `--tabler-shadow-input` | `0 1px 1px rgba(18,18,23,0.06)` | Input fields |
| `--tabler-shadow-card` | `0 0 4px rgba(18,18,23,0.04)` | Card elevation |

**Usage rule:** Cards use `shadow` (Tabler default). `shadow-lg` kept for overlays (dialogs, popovers, dropdowns). Never upgrade shadows; always reduce.

## Spacing

| Tabler Primitive | Value | Tailwind Equivalent | Notes |
|---|---|---|---|
| `--tabler-spacer-0` | 0 | `spacing-0` | |
| `--tabler-spacer-1` | 0.25rem (4px) | `spacing-1` | |
| `--tabler-spacer-2` | 0.5rem (8px) | `spacing-2` | |
| `--tabler-spacer-3` | 1rem (16px) | `spacing-4` | Note: spacer-3 ≠ spacing-3 |
| `--tabler-spacer-4` | 1.5rem (24px) | `spacing-6` | |
| `--tabler-spacer-5` | 2rem (32px) | `spacing-8` | |
| `--tabler-spacer-6` | 2.5rem (40px) | `spacing-10` | |
| `--tabler-spacer-7` | 3rem (48px) | `spacing-12` | |
| `--tabler-spacer-8` | 4rem (64px) | `spacing-16` | |

**Note:** Tabler spacing doesn't map 1:1 to Tailwind spacing scale.

## Typography

| Tabler Primitive | Value | Tailwind / Notes |
|---|---|---|
| `--tabler-font-size-base` | 0.875rem (14px) | `text-sm` — Tabler body text |
| `--tabler-font-size-xs` | 0.75rem (12px) | `text-xs` |
| `--tabler-font-size-sm` | 0.875rem (14px) | `text-sm` (same as base) |
| `--tabler-font-size-md` | 1rem (16px) | `text-base` |
| `--tabler-font-size-lg` | 1.25rem (20px) | `text-xl` |
| `--tabler-line-height-base` | 1.4285714286 | Body line-height |
| `--tabler-line-height-sm` | 1.1428571429 | Tight (headings h1-h2) |
| `--tabler-font-weight-medium` | 500 | `font-medium` |
| `--tabler-font-weight-bold` | 600 | `font-semibold` — used for headings |

**Usage rule:** Form controls use `text-sm` (not `text-base md:text-sm` — remove responsive override).

## Colors — Primary & Status

| Tabler Primitive | shadcn Alias | Value (Light/Dark) |
|---|---|---|
| `--tabler-primary` | `--primary` | #066fd1 / #066fd1 |
| `--tabler-white` | `--primary-foreground` | #ffffff / #ffffff |
| `--tabler-danger` | `--destructive` | #d63939 / #d63939 |
| `--tabler-success` | — (Layer 2: `--interactive-success`) | #2fb344 / #2fb344 |
| `--tabler-warning` | — (Layer 2: `--interactive-warning`) | #f59f00 / #f59f00 |
| `--tabler-info` | — (Layer 2: `--interactive-info`) | #4299e1 / #4299e1 |
| — | `--ring` | #066fd1 (primary color) |

**Note:** Interactive colors stay the same in dark mode — they maintain brand identity.

## Colors — Surfaces

| Layer 2 (Semantic) | shadcn Alias | Light | Dark |
|---|---|---|---|
| `--surface-page` | `--background` | #f9fafb | #030712 |
| `--surface-card` | `--card` | #ffffff | #111827 |
| `--surface-elevated` | `--popover` | #ffffff | #111827 |
| `--surface-secondary` | `--secondary`, `--muted`, `--accent` | #f3f4f6 | #1f2937 |
| `--border-default` | `--border`, `--input` | #e5e7eb | #374151 |
| `--text-primary` | `--foreground`, `--card-foreground` | #111827 | #e5e7eb |
| `--text-secondary` | `--muted-foreground` | #6b7280 | #9ca3af |

**Note:** `--input` in shadcn is the *border* color for inputs, not the input background. Input background is set via `bg-white dark:bg-input` class on the element.

## Dark Mode

Interactive colors (primary, danger, success, warning, info) stay the same in dark mode. Surfaces, text, and borders swap via the `.dark` selector in `app/globals.css`.

NEVER hardcode dark mode overrides in component classes. NEVER add `dark:` prefixes to color utility replacements. The CSS variable system handles dark mode automatically.
