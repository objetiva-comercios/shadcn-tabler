# Universal Tabler Patterns

Applied when MCP data is unavailable, MCP status is "INFERRED", or component is not in the confirmed dataset. These are best-effort rules derived from the established Phase 2 transformation patterns.

## Border Radius

- `rounded-xl` → `rounded-md` (never use xl for Tabler aesthetic)
- `rounded-lg` → `rounded-sm` (interactive elements: buttons, triggers, cards use 4px)
- `rounded-md` → keep (form controls: inputs, selects, textareas use 6px)
- `rounded-full` → keep (pills/badges are intentional in Tabler)
- `rounded-sm` → keep (already at Tabler 4px)
- `rounded` → keep (Tabler default 6px; correct for form controls)

## Heights (Interactive Elements Only)

Apply height compaction to buttons, triggers, and other interactive controls. Do NOT change heights on static content (cards, containers, images).

- `h-10` → `h-9` (40px → 36px — large variant)
- `h-9` → `h-8` (36px → 32px — Tabler default interactive height)
- `h-8` → `h-7` (32px → 28px — small variant)
- `data-[size=default]:h-N` → reduce by 1 step
- `data-[size=sm]:h-N` → reduce by 1 step

## Shadows

- `shadow-2xl` → `shadow-xl` (reduce 1 level)
- `shadow-xl` → `shadow-lg` (reduce 1 level)
- `shadow-md` → `shadow-sm`
- `shadow-sm` → `shadow` (Tabler default card shadow)
- `shadow-xs` → keep (already subtle)
- `shadow-lg` → keep for overlays (dialogs, popovers, dropdowns — maintain high elevation)
- `shadow-none` → keep

## Backgrounds (Form Controls Only)

Apply only to form controls (inputs, selects, textareas, comboboxes). Do NOT change backgrounds on cards, containers, or buttons.

- `bg-transparent` → `bg-white dark:bg-input` (form inputs need explicit backgrounds)
- `dark:bg-input/30` → `dark:bg-input` (solid dark mode background; remove opacity modifier)
- Do NOT change `bg-primary`, `bg-secondary`, `bg-muted`, etc. — these use CSS variables and are correct

## Padding / Spacing

Apply to card-like containers and table cells. Do NOT change padding on interactive controls.

- `py-6` → `py-4` (card outer padding — top/bottom)
- `px-6` → `px-4` (card outer padding — left/right)
- `p-3` → `p-2` (table cells — tighter table layout)
- `gap-6` → `gap-4` (card content gaps)

## Typography (Form Controls Only)

- `text-base md:text-sm` → `text-sm` (remove responsive override; Tabler uses 14px for all form control text)

## What to NEVER Change

- **Color utilities**: `bg-primary`, `text-foreground`, `border-border`, etc. — handled by CSS variables
- **Accessibility attributes**: `aria-*`, `role`, `focus-visible:*`, `data-*` attributes
- **Component API surface**: props, types, exports, function signatures, forwardRef, displayName
- **`dark:` prefixes**: CSS variables handle dark mode automatically via `.dark` selector
- **Animations and transitions**: `transition-*`, `animate-*`, `duration-*`
- **Focus ring styles**: `ring-*`, `focus-visible:ring-*`, `outline-*`
- **`rounded-full`**: pills and badges are intentional in Tabler
- **`shadow-lg`** on overlays: dialogs, popovers, and dropdowns intentionally use higher elevation

## Summary Note

After applying universal patterns, add to transformation summary:

- "Component not in MCP data — universal patterns applied" (when MCP returns not-found)
- "MCP unavailable — universal patterns applied" (when MCP tool calls fail)
- "MCP status INFERRED — universal patterns applied alongside MCP guidance" (when status is INFERRED)
