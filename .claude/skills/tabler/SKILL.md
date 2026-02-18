---
name: tabler
description: >
  Apply Tabler UI aesthetic to shadcn/ui components. Use when the user is
  working with files in components/ui/, asks to transform a shadcn component,
  or mentions making components look like Tabler.
allowed-tools: Read, Write, Edit, Bash, Grep, Glob
---

# Tabler Aesthetic Skill

## Overview

This skill transforms shadcn/ui components to match the Tabler UI visual aesthetic — same colors, typography, spacing, borders, and shadows as native Tabler components, while retaining full shadcn functionality and API. It uses the `shadcn-tabler-mcp` MCP server for per-component transformation data, which provides authoritative class replacement rules for 59 known components. Reference files in `references/` supply token mapping tables and universal fallback patterns for on-demand lookup.

## Prerequisites Check

Before any transformation, verify:

1. **shadcn installed**: Check `components/ui/` directory exists.
   - If missing: "This skill requires shadcn/ui — install with `npx shadcn@latest init`"

2. **Theme layer present**: Grep globals.css for `--tabler-primary`.
   ```bash
   grep -q "\-\-tabler-primary" app/globals.css && echo "theme found" || echo "missing"
   ```
   - If missing: **Stop transformation.** Inform user: "Theme layer missing — install Tabler CSS tokens into globals.css first. See `references/token-mapping.md` for the complete variable system."

Both checks must pass before proceeding.

## Transformation Workflow

Follow this exact sequence for every transformation (single or batch):

### Step 1: Query Aesthetic (MANDATORY)

Call `query-aesthetic` with the component name.

- Status **CONFIRMED**: use the exact `classReplacements` from the response — these are Phase 2 verified patterns
- Status **INFERRED**: use as guidance and also apply universal patterns from `references/universal-patterns.md`
- **Error / not found**: skip to universal patterns

### Step 1b: Resolve Tokens (OPTIONAL)

If the transformation involves a token question (e.g., "what Tailwind class does `--tabler-border-radius-md` map to?"), call `map-tokens` with the Tabler CSS variable name.

- Use `map-tokens` for on-demand, single-token resolution during a transformation
- Use `references/token-mapping.md` for offline bulk lookup or when MCP is unavailable
- Do NOT call `map-tokens` for every transformation — only when a specific token mapping is unclear

### Step 2: Transform Source (MANDATORY)

Call `transform-component` with the component name. The response returns the transformed source code.

- **CONFIRMED** prefix: write the file as-is
- **INFERRED** prefix: review and apply additional universal patterns if needed

### Step 3: Write File

Write the transformed source to `components/ui/{component}.tsx`.

### Step 4: Summarize

One line per significant change. Format: `- old-class → new-class (reason)`

Example output:
```
Transformed: button.tsx
- rounded-md → rounded-sm (Tabler 4px radius for interactive elements)
- h-9 → h-8 (Tabler compact height, 32px)
- px-4 → px-3 (tighter horizontal padding)
Verify: tsc --noEmit passed
```

Do NOT produce verbose diffs, before/after code blocks, or multi-paragraph explanations.

### Step 5: Verify

```bash
npx tsc --noEmit
```

Then grep the component file for remaining un-transformed patterns:
- `rounded-xl` in interactive elements (buttons, triggers)
- `shadow-md` in cards or containers
- `bg-transparent` in form controls (inputs, selects, textareas)

**CRITICAL: NEVER skip MCP queries.** Always call `query-aesthetic` and `transform-component` — and `map-tokens` when resolving specific token questions — the MCP data is authoritative. Do not rely on built-in knowledge of what transformations should be. The MCP tools exist precisely because component transformations are specific, Phase 2 verified, and not to be guessed.

## Edge Cases

### Unknown Component

`query-aesthetic` returns an error or "not found":

- Apply universal patterns only from `references/universal-patterns.md`
- Note in summary: "Component not in MCP data — universal patterns applied"

### Already-Transformed Component

- Call `transform-component` anyway — re-transformation ensures consistency with latest patterns
- Do NOT check whether transformation is "needed" — always re-apply to catch pattern drift
- No warning needed; silent re-transformation is correct behavior

### Missing Theme Layer

Caught in prerequisites check:

- Stop transformation immediately
- Inform user: "Theme layer missing — install Tabler CSS tokens into globals.css first"
- Point to `references/token-mapping.md` for the complete 3-layer variable system

### MCP Server Unavailable

Tool calls fail or return errors:

- Fall back to `references/universal-patterns.md`
- Note in summary: "MCP unavailable — universal patterns applied"
- Do NOT fail silently; always tell the user what mode was used

### Dark Mode

- No action needed in components
- The CSS variable system in `app/globals.css` handles dark mode via the `.dark` selector
- NEVER add `dark:` prefixes to class replacements
- NEVER hardcode hex values — use semantic tokens (`bg-primary`, `text-foreground`, etc.)

## Batch Mode

**Trigger:** User says any of:

- "transform all components"
- "apply Tabler to all"
- "batch transform"

**Single mode (default):** All other invocations. Transform the component currently being discussed, recently edited, or named in the request.

**Batch execution:**

1. Glob `components/ui/*.tsx` to list all component files
2. For each component: run the full transformation workflow (query-aesthetic → transform-component → write)
3. After all components: run a single `npx tsc --noEmit`
4. Show one-line summary per component transformed

In batch mode, always re-transform all found components — no skip logic for already-transformed files.

## Reference Files

Load these files on demand when specific lookup is needed:

- **`references/token-mapping.md`** — Complete Tabler→shadcn token tables (border radius, shadows, spacing, typography, colors). Read for bulk token lookup or when MCP is unavailable. For single-token resolution during a transformation, call `map-tokens` instead.

- **`references/transformation-patterns.md`** — Phase 2 confirmed before/after examples for the 10 core components (Button, Input, Card, Badge, Alert, Textarea, Table, Dialog, Select, Dropdown Menu). Read when checking established patterns for a known component.

- **`references/universal-patterns.md`** — Fallback rules for border radius, heights, shadows, backgrounds, and spacing. Applied to unknown/inferred components or when MCP is unavailable.
