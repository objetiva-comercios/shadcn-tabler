---
phase: 03-mcp-server
plan: 01
subsystem: infra
tags: [mcp, typescript, nodejs, esm, stdio, zod, modelcontextprotocol]

# Dependency graph
requires:
  - phase: 02-core-components
    provides: "Transformation patterns established for 10 confirmed shadcn components"
provides:
  - "mcp-server npm package scaffold with ESM TypeScript config"
  - "McpServer entry point with StdioServerTransport and 5 registered handlers"
  - "Data loader using import.meta.url for ESM-compatible path resolution"
  - "Word-boundary class replacement transformer"
  - "Three MCP tools: transform-component, query-aesthetic, map-tokens"
  - "Two MCP resources: component://{name}, tokens://{category}"
affects:
  - "03-02-data-files (data dir structure must match loader expectations)"
  - "03-03-build-verify (TypeScript compile entry)"
  - ".mcp.json configuration in shadcn-tabler-skill"

# Tech tracking
tech-stack:
  added:
    - "@modelcontextprotocol/sdk ^1.26.0"
    - "zod ^3.25.0"
    - "tsx ^4.0.0 (devDep)"
    - "typescript ^5.0.0 (devDep)"
  patterns:
    - "ESM NodeNext module resolution with mandatory .js import extensions"
    - "All MCP tools use server.tool() with Zod input schema"
    - "All MCP resources use server.resource() with ResourceTemplate"
    - "stdio transport: never console.log (corrupts JSON-RPC), only console.error"
    - "Data file path resolved via import.meta.url, handles both src/ (tsx) and dist/ (node) layouts"

key-files:
  created:
    - "mcp-server/package.json"
    - "mcp-server/tsconfig.json"
    - "mcp-server/src/index.ts"
    - "mcp-server/src/lib/types.ts"
    - "mcp-server/src/lib/loader.ts"
    - "mcp-server/src/lib/transformer.ts"
    - "mcp-server/src/tools/transform-component.ts"
    - "mcp-server/src/tools/query-aesthetic.ts"
    - "mcp-server/src/tools/map-tokens.ts"
    - "mcp-server/src/resources/component-resources.ts"
    - "mcp-server/src/resources/token-resources.ts"
  modified: []

key-decisions:
  - "mcp-server initialized as its own git repo (sibling to Next.js project, not a subdirectory)"
  - "DATA_DIR detection: if __dirname contains 'dist', resolve to package-root/src/data; else resolve src/lib -> src/data"
  - "transform-component returns status header comment (CONFIRMED vs INFERRED) so caller knows confidence level"
  - "NEXT_PROJECT_DIR env var with fallback to sibling ../shadcn-tabler-skill for source file resolution"
  - "map-tokens searches all 6 categories without requiring --tabler- prefix in query"

patterns-established:
  - "Register pattern: export function register*(server: McpServer): void"
  - "Error returns: { isError: true, content: [{ type: 'text', text: '...' }] }"
  - "Success returns: { content: [{ type: 'text', text: '...' }] }"
  - "ResourceTemplate list callback maps array to { uri, name, mimeType } objects"

requirements-completed: [MCP-01, MCP-02, MCP-03, MCP-04, MCP-05]

# Metrics
duration: 4min
completed: 2026-02-17
---

# Phase 03 Plan 01: MCP Server TypeScript Source Tree Summary

**Standalone MCP server npm package (shadcn-tabler-mcp) with 3 tools and 2 resources exposing shadcn-to-Tabler transformation knowledge over stdio transport**

## Performance

- **Duration:** 4 min
- **Started:** 2026-02-17T19:56:50Z
- **Completed:** 2026-02-17T20:00:43Z
- **Tasks:** 2
- **Files modified:** 11 created

## Accomplishments

- Complete TypeScript source tree for MCP server at `/temporal/mcp-server/` (sibling to Next.js project)
- Three MCP tools registered: `transform-component` (reads source + applies replacements), `query-aesthetic` (returns full spec JSON), `map-tokens` (Tabler var to Tailwind class)
- Two MCP resources registered: `component://{name}` and `tokens://{category}` both with list callbacks
- All code follows ESM NodeNext conventions with `.js` import extensions and zero `console.log` usage

## Task Commits

Each task was committed atomically in the mcp-server git repo:

1. **Task 1: Create MCP server package scaffold with entry point and data loader** - `58a1086` (feat)
2. **Task 2: Register three MCP tools and two resource types** - `8354f60` (feat)

## Files Created/Modified

- `mcp-server/package.json` - ESM package config with bin entry, MCP SDK + zod deps
- `mcp-server/tsconfig.json` - NodeNext module resolution, resolveJsonModule, strict mode
- `mcp-server/src/index.ts` - Shebang, McpServer, StdioServerTransport, all 5 registrations
- `mcp-server/src/lib/types.ts` - ComponentData, TokenMapping, TokenCategory interfaces, TOKEN_CATEGORIES const
- `mcp-server/src/lib/loader.ts` - ESM path resolution via import.meta.url, readFileSync JSON loading
- `mcp-server/src/lib/transformer.ts` - Word-boundary regex class replacement
- `mcp-server/src/tools/transform-component.ts` - Reads TSX source, applies class map, returns with status header
- `mcp-server/src/tools/query-aesthetic.ts` - Returns full component data JSON
- `mcp-server/src/tools/map-tokens.ts` - Searches all 6 token categories for Tabler variable match
- `mcp-server/src/resources/component-resources.ts` - component://{name} resource with list
- `mcp-server/src/resources/token-resources.ts` - tokens://{category} resource with list

## Decisions Made

- Initialized mcp-server as its own git repository (sibling directory, independent npm package publishable to npm)
- DATA_DIR resolved via `__dirname` check: if `dist` in path, go up to package root then into `src/data`; otherwise go up from `src/lib` to `src/data` — handles both `tsx` dev and compiled `node dist/` modes
- `transform-component` prefixes output with `// [CONFIRMED]` or `// [INFERRED]` comment so callers know transformation confidence
- `NEXT_PROJECT_DIR` env var with fallback to `../shadcn-tabler-skill` sibling path for source file resolution
- `map-tokens` accepts any string and searches all categories (no `--tabler-` prefix enforcement) to handle varied user queries

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None - no external service configuration required. npm install and build happen in Plan 03-03.

## Next Phase Readiness

- TypeScript source tree complete and ready for Plan 03-02 (JSON data files) to populate `src/data/`
- After 03-02 completes, Plan 03-03 can run `npm install && npm run build` to verify compilation
- Server can then be wired into `.mcp.json` for Claude Code integration

---
*Phase: 03-mcp-server*
*Completed: 2026-02-17*

## Self-Check: PASSED

All 11 source files verified to exist on disk. Both task commits (58a1086, 8354f60) verified in mcp-server git repository.
