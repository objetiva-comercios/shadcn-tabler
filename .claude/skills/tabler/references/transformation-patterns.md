# Established Transformation Patterns

Patterns verified across all Phase 2 and Phase 5 transformations — 60 components total. CONFIRMED transformations — use exactly as written when MCP returns CONFIRMED status.

## Pattern Rules

1. **Border radius**: buttons/cards → `rounded-sm` (4px); form controls (inputs, selects, textareas) → `rounded-md` (6px); badges → `rounded-full` (keep); alerts → `rounded-md` (6px)
2. **Height compaction**: `h-10` → `h-9`; `h-9` → `h-8`; `h-8` → `h-7` (all interactive elements reduced by 4px)
3. **Background solidification**: `bg-transparent` → `bg-white`; `dark:bg-input/30` → `dark:bg-input` (form controls need explicit backgrounds)
4. **Shadow reduction**: `shadow-sm` → `shadow` (uses Tabler `@theme` shadow value); `shadow-lg` kept for overlays

---

## Phase 2 Components (10) — Original Confirmed Set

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

---

## Form Controls (12) — Phase 5 Plan 02

### Checkbox

- **No changes needed.** Already uses `rounded-[4px]` (explicit 4px matching Tabler exactly). `size-4` is correct.

### Label

- **No changes needed.** Already uses `text-sm font-medium` — the correct Tabler form label style.

### Radio Group

- `dark:bg-input/30` → `dark:bg-input` (RadioGroupItem solid dark mode background)
- `rounded-full` kept — circular radio buttons match Tabler

### Switch

- **No changes needed.** `rounded-full` intentional for toggle pill shape. Custom `data-size` heights already compact.

### Progress

- **No changes needed.** `rounded-full` intentional pill shape for progress bars.

### Slider

- `shadow-sm` → `shadow` on thumb (Tabler subtle shadow system)
- `rounded-full` kept on thumb and track (intentional circular shapes)

### Toggle

- `rounded-md` → `rounded-sm` (base variant — button-like interactive element)
- `h-9` → `h-8` (default size); `h-8` → `h-7` (sm); `h-10` → `h-9` (lg)

### Toggle Group

- `rounded-md` → `rounded-sm` on group container
- `rounded-l-md` → `rounded-l-sm` on first item; `rounded-r-md` → `rounded-r-sm` on last item

### Input OTP

- `h-9` → `h-8` on slots (4px height compaction)
- `dark:bg-input/30` → `dark:bg-input` (solid dark mode background)

### Form

- **No changes needed.** Pure React Hook Form wrapper. Visual transformations belong in child Input/Label components.

### Calendar

- Container `p-3` → `p-2` (tighter padding)
- `dropdown_root` keeps `rounded-md` (form control 6px)
- Day buttons inherit from already-transformed Button component

### Sonner

- **No changes needed.** Uses `--border-radius: var(--radius)` CSS variable — inherits from theme.

---

## Navigation & Overlays (12) — Phase 5 Plans 02 & 03

### Accordion

- AccordionTrigger: `rounded-md` → `rounded-sm`

### Alert Dialog

- `AlertDialogContent`: `rounded-lg` → `rounded-sm` (4px Tabler radius)
- `shadow-lg` kept for overlay elevation

### Command

- Command container: `rounded-md` → `rounded-sm`
- CommandItem hover state: `rounded-sm` (no change needed)

### Context Menu

- `ContextMenuContent`: `rounded-md` → `rounded-sm`
- `ContextMenuSubContent`: `rounded-md` → `rounded-sm`
- Menu items use `rounded-sm` for hover state

### Drawer

- Top drawer: `rounded-b-lg` → `rounded-b-sm`
- Bottom drawer: `rounded-t-lg` → `rounded-t-sm`
- Left/right side panels: no radius change (full viewport height)

### Hover Card

- `HoverCardContent`: `rounded-md` → `rounded-sm`
- `shadow-md` kept for overlay elevation

### Menubar

- Menubar root: `h-9` → `h-8`, `rounded-md` → `rounded-sm`
- `MenubarContent`: `rounded-md` → `rounded-sm`
- `MenubarSubContent`: `rounded-md` → `rounded-sm`

### Navigation Menu

- Trigger style: `h-9` → `h-8`, `rounded-md` → `rounded-sm`
- `NavigationMenuViewport`: `rounded-md` → `rounded-sm`
- `NavigationMenuLink`: `rounded-md` → `rounded-sm`

### Popover

- `PopoverContent`: `rounded-md` → `rounded-sm`
- `shadow-md` kept for overlay elevation

### Sheet

- **No changes needed.** SheetContent spans full viewport edge — no border-radius by design. Matches Tabler side panel behavior.

### Tabs

- `TabsList`: `rounded-lg` → `rounded-sm`, `h-9` → `h-8`
- `TabsTrigger`: `rounded-md` → `rounded-sm`

### Tooltip

- `TooltipContent`: `rounded-md` → `rounded-sm`

---

## Layout & Utility (12) — Phase 5 Plan 03

### Aspect Ratio

- **No changes needed.** Structural/utility wrapper with no visual classes.

### Avatar

- **No changes needed.** `rounded-full` intentional for circular avatars (Tabler standard). Size classes already compact.

### Breadcrumb

- **No changes needed.** Structural/utility component. No border-radius or height classes to modify.

### Carousel

- **No changes needed.** `rounded-full` intentional on prev/next buttons (circular carousel nav). Slide items have no explicit border-radius.

### Chart

- `ChartTooltipContent`: `rounded-lg` → `rounded-sm`
- Shadow: `shadow-xl` → `shadow-lg` (Tabler subtle shadow system)

### Collapsible

- **No changes needed.** Pure behavior wrapper with no visual classes.

### Pagination

- **No changes needed.** Uses `buttonVariants` from the already-transformed Button component — inherits `rounded-sm` at render time.

### Resizable

- **No changes needed.** Structural/utility component. No border-radius classes to modify.

### Scroll Area

- **No changes needed.** Uses `rounded-[inherit]` on viewport — inherits from parent.

### Separator

- **No changes needed.** Structural 1px line with no border-radius.

### Sidebar

- `SidebarMenuButton`: `rounded-md` → `rounded-sm`
- `SidebarMenuAction`: `rounded-md` → `rounded-sm`
- `SidebarMenuBadge`: `rounded-md` → `rounded-sm`
- `SidebarMenuSubButton`: `rounded-md` → `rounded-sm`
- `SidebarGroupAction`: `rounded-md` → `rounded-sm`
- Floating sidebar variant: `rounded-lg` → `rounded-sm`
- Inset sidebar variant: `rounded-xl` → `rounded-sm`

### Skeleton

- **No changes needed.** `rounded-md` intentionally kept — skeleton represents the shape of the content it placeholders (not an interactive element).

---

## Non-Standard Patterns (14) — Pattern Documentation Only

These are composite patterns or custom components with no installable `.tsx` file. Transformation rules describe the pattern.

### Button Group

- Group container: `rounded-md` → `rounded-sm`
- Pattern: flex row with adjacent button borders, first/last child border-radius overrides

### Combobox

- Trigger button: `rounded-md` → `rounded-sm`, `h-9` → `h-8`
- Built on Button + Popover + Command — apply Button and Command rules

### Data Table

- Header cells: `h-10` → `h-9`
- Container: `rounded-lg` → `rounded-sm`
- Built on Table — follows Table transformation rules

### Date Picker

- Trigger: `rounded-md` → `rounded-sm`, `h-9` → `h-8`
- Built on Button + Popover + Calendar — apply Button and Select rules

### Direction

- **Pattern documentation only.** Context provider with no visual classes.

### Empty

- **Pattern documentation only.** Empty state pattern uses standard Tabler spacing and typography.

### Field

- **Pattern documentation only.** Layout composition; child components handle their own visual classes.

### Input Group

- Group container: `rounded-md` → `rounded-sm`
- Height: `h-9` → `h-8` (matches Input height)

### Item

- **Pattern documentation only.** Apply `rounded-sm` for interactive item variants.

### Kbd

- Keyboard key element: `rounded-md` → `rounded-sm`

### Native Select

- `h-9` → `h-8`, `rounded-md` → `rounded-sm`
- Follows same rules as Input component

### Spinner

- **Pattern documentation only.** Circular animation; no border-radius changes needed.

### Toast

- Toast notification: `rounded-lg` → `rounded-sm`, `rounded-md` → `rounded-sm`
- Note: shadcn default toast is now Sonner; this covers legacy Radix Toast pattern

### Typography

- **Pattern documentation only.** Handled by CSS base styles in `globals.css`, not a component file.
