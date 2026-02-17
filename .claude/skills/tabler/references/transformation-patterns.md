# Established Transformation Patterns

Patterns verified in Phase 2 on the 10 most-used shadcn components. These are CONFIRMED transformations — use exactly as written when MCP returns CONFIRMED status.

## Pattern Rules

1. **Border radius**: buttons/cards → `rounded-sm` (4px); form controls (inputs, selects, textareas) → `rounded-md` (6px); badges → `rounded-full` (keep); alerts → `rounded-md` (6px)
2. **Height compaction**: `h-10` → `h-9`; `h-9` → `h-8`; `h-8` → `h-7` (all interactive elements reduced by 4px)
3. **Background solidification**: `bg-transparent` → `bg-white`; `dark:bg-input/30` → `dark:bg-input` (form controls need explicit backgrounds)
4. **Shadow reduction**: `shadow-sm` → `shadow` (uses Tabler `@theme` shadow value); `shadow-lg` kept for overlays

## Per-Component Changes

### Button

- `rounded-md` → `rounded-sm` (base variant — 4px Tabler radius)
- `h-9` → `h-8` (default size — 32px Tabler compact height)
- `h-8` → `h-7` (sm variant — 28px)
- `h-10` → `h-9` (lg variant — 36px)
- Icon sizes: `size-4` → `size-3` (icon variant), all icon-only sizes reduced 4px
- `px-4 has-[>svg]:px-3` → `px-3 has-[>svg]:px-2` (default); `px-3 has-[>svg]:px-2.5` → `px-2.5 has-[>svg]:px-2` (sm)

### Input

- `h-9` → `h-8` (32px compact height)
- `bg-transparent` → `bg-white` (explicit background for form control)
- `dark:bg-input/30` → `dark:bg-input` (solid dark mode background)
- `text-base md:text-sm` → `text-sm` (Tabler 14px body text; remove responsive override)

### Card

- `rounded-xl` → `rounded-sm` (4px — most visible Tabler change)
- `py-6` → `py-4` (tighter card padding)
- `gap-6` → `gap-4` (tighter content gap)
- `shadow-sm` → `shadow` (Tabler default card shadow)
- All sub-components: `px-6` → `px-4` (CardHeader, CardContent, CardFooter)

### Badge

- **No changes needed.** The existing `rounded-full` pill shape and `px-2 py-0.5 text-xs` compact sizing already matches Tabler badge visual style exactly.

### Alert

- `rounded-lg` → `rounded-md` (8px → 6px form-control radius)

### Textarea

- Same as Input: `bg-transparent` → `bg-white`, `dark:bg-input/30` → `dark:bg-input`
- `text-base md:text-sm` → `text-sm` (remove responsive override)
- Border radius: keep `rounded-md` (6px — form control)

### Table

- `TableHead` height: `h-10` → `h-9` (compact header row)
- `TableCell` and `TableHead` padding: `p-3` → `p-2` (tighter table cells)
- Table container `div`: add `rounded-sm` for standalone table usage (harmless when inside Card)

### Dialog

- `DialogContent`: `rounded-lg` → `rounded-sm` (4px Tabler radius)
- Shadow: `shadow-lg` — **keep** (dialogs use higher elevation; do not reduce)

### Select

- `SelectTrigger`: `h-9` → `h-8` (default); `h-8` → `h-7` (sm variant)
- `SelectTrigger`: `bg-transparent` → `bg-white` (explicit background)
- `SelectContent`: `rounded-md` — **keep** (form controls use 6px)

### Dropdown Menu

- `DropdownMenuContent`: `rounded-md` → `rounded-sm` (4px for overlay panels)
- `DropdownMenuSubContent`: `rounded-md` → `rounded-sm` (consistent with parent)
- Shadow on content: keep `shadow-md` (overlays maintain higher elevation)
