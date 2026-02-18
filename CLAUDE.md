# shadcn-tabler

This project transforms shadcn/ui components to match Tabler UI's visual aesthetic.

## Tabler Aesthetic — Auto-Activate

When working with any file in `components/ui/`, automatically apply Tabler styling:

1. **Always query the MCP server** before transforming — call `query-aesthetic`, `transform-component`, and `map-tokens` from the `shadcn-tabler-mcp` server
2. **Use the `/tabler` skill** for the complete transformation workflow
3. **Never modify component APIs** — only change visual classes (border-radius, heights, shadows, backgrounds)
4. **Keep summaries concise** — one line per change, not verbose diffs

## Key Rules

- CSS variables handle colors and dark mode — never hardcode hex values or add `dark:` prefixes
- Border radius: buttons/cards use `rounded-sm` (4px), form controls use `rounded-md` (6px)
- Heights: all interactive elements compact by 4px (h-9→h-8, h-8→h-7)
- Shadows: use Tabler's subtle shadow system (shadow-sm→shadow)

## MCP Server

This project uses the `shadcn-tabler-mcp` MCP server (configured in `.mcp.json`). Always call its tools — never rely on built-in knowledge for transformation specifics.

- `map-tokens` converts Tabler CSS variable names to Tailwind utility classes (use for token questions during transformation)

## Skill Reference

Full transformation workflow: `.claude/skills/tabler/SKILL.md`
Token mapping tables: `.claude/skills/tabler/references/token-mapping.md`
Transformation patterns: `.claude/skills/tabler/references/transformation-patterns.md`
Universal fallback rules: `.claude/skills/tabler/references/universal-patterns.md`
