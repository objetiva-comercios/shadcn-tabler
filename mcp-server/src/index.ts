#!/usr/bin/env node

import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { TOKEN_MAP } from "./data/token-map.js";
import { PATTERNS, UNIVERSAL_PATTERNS } from "./data/patterns.js";
import {
  readComponent,
  listComponents,
  readReferenceDoc,
} from "./utils/file-reader.js";

const server = new McpServer({
  name: "shadcn-tabler-mcp",
  version: "1.0.0",
});

// ─── Tools ───────────────────────────────────────────────────────────

server.registerTool("query-aesthetic", {
  title: "Query Aesthetic",
  description:
    "Look up the Tabler transformation pattern for a shadcn/ui component. Returns CONFIRMED status with exact class replacements for known components, or INFERRED with universal fallback rules.",
  inputSchema: {
    component: z.string().describe("Component name (e.g. 'button', 'card', 'input')"),
  },
}, async ({ component }) => {
  const key = component.toLowerCase().replace(/\s+/g, "-");
  const pattern = PATTERNS.get(key);

  if (pattern) {
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              status: "CONFIRMED",
              component: pattern.name,
              noChanges: pattern.noChanges,
              classReplacements: pattern.classReplacements,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(
          {
            status: "INFERRED",
            component: key,
            note: "Component not in confirmed dataset. Apply these universal fallback rules:",
            classReplacements: UNIVERSAL_PATTERNS,
          },
          null,
          2
        ),
      },
    ],
  };
});

server.registerTool("transform-component", {
  title: "Transform Component",
  description:
    "Read the already-transformed source code of a shadcn/ui component from the shadcn-tabler project. Returns the full .tsx file content.",
  inputSchema: {
    component: z.string().describe("Component name (e.g. 'button', 'card', 'input')"),
  },
}, async ({ component }) => {
  const name = component.toLowerCase().replace(/\s+/g, "-");
  const { found, source } = readComponent(name);

  if (!found) {
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({
            error: `Component '${name}' not found in components/ui/. Available: ${listComponents().join(", ")}`,
          }),
        },
      ],
      isError: true,
    };
  }

  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(
          {
            status: "CONFIRMED",
            component: name,
            source,
          },
          null,
          2
        ),
      },
    ],
  };
});

server.registerTool("map-tokens", {
  title: "Map Tokens",
  description:
    "Look up a Tabler CSS variable and return its shadcn alias, value, Tailwind class, and category.",
  inputSchema: {
    token: z.string().describe("Tabler CSS variable name (e.g. '--tabler-border-radius-sm')"),
  },
}, async ({ token }) => {
  const mapping = TOKEN_MAP[token];

  if (!mapping) {
    // Try fuzzy match without -- prefix
    const normalized = token.startsWith("--") ? token : `--${token}`;
    const fuzzy = TOKEN_MAP[normalized];

    if (fuzzy) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({ token: normalized, ...fuzzy }, null, 2),
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({
            error: `Token '${token}' not found. Available tokens: ${Object.keys(TOKEN_MAP).join(", ")}`,
          }),
        },
      ],
      isError: true,
    };
  }

  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify({ token, ...mapping }, null, 2),
      },
    ],
  };
});

// ─── Static Resources ────────────────────────────────────────────────

const staticResources: Array<{ name: string; uri: string; title: string; description: string; docKey: string }> = [
  {
    name: "transformation-patterns",
    uri: "reference://transformation-patterns",
    title: "Transformation Patterns",
    description: "Confirmed class replacement patterns for all 46+ shadcn/ui components",
    docKey: "transformation-patterns",
  },
  {
    name: "token-mapping",
    uri: "reference://token-mapping",
    title: "Token Mapping",
    description: "Complete Tabler-to-shadcn token reference (border-radius, shadows, spacing, typography, colors)",
    docKey: "token-mapping",
  },
  {
    name: "universal-patterns",
    uri: "reference://universal-patterns",
    title: "Universal Patterns",
    description: "Fallback transformation rules for unknown or INFERRED components",
    docKey: "universal-patterns",
  },
  {
    name: "skill",
    uri: "reference://skill",
    title: "Tabler Skill",
    description: "Full transformation workflow documentation (SKILL.md)",
    docKey: "skill",
  },
  {
    name: "globals-css",
    uri: "reference://globals-css",
    title: "Globals CSS",
    description: "3-layer CSS variable system (Tabler primitives → semantic → shadcn aliases)",
    docKey: "globals-css",
  },
];

for (const res of staticResources) {
  server.registerResource(res.name, res.uri, {
    title: res.title,
    description: res.description,
    mimeType: res.docKey === "globals-css" ? "text/css" : "text/markdown",
  }, async (uri) => {
    const { found, content } = readReferenceDoc(res.docKey);
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: res.docKey === "globals-css" ? "text/css" : "text/markdown",
          text: found ? content : `Error: Reference doc '${res.docKey}' not found`,
        },
      ],
    };
  });
}

// ─── Template Resources ──────────────────────────────────────────────

// component://{name} — read any component file on demand
server.registerResource(
  "component",
  new ResourceTemplate("component://{name}", {
    list: async () => ({
      resources: listComponents().map((c) => ({
        uri: `component://${c}`,
        name: `${c}.tsx`,
      })),
    }),
  }),
  {
    title: "Component Source",
    description: "Read the source of any transformed shadcn/ui component",
    mimeType: "text/typescript",
  },
  async (uri, { name }) => {
    const componentName = Array.isArray(name) ? name[0] : name;
    const { found, source } = readComponent(componentName);
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: "text/typescript",
          text: found ? source : `Error: Component '${componentName}' not found`,
        },
      ],
    };
  }
);

// pattern://{name} — parsed pattern data per component
server.registerResource(
  "pattern",
  new ResourceTemplate("pattern://{name}", {
    list: async () => ({
      resources: Array.from(PATTERNS.keys()).map((c) => ({
        uri: `pattern://${c}`,
        name: c,
      })),
    }),
  }),
  {
    title: "Component Pattern",
    description: "Parsed transformation pattern data for a specific component",
    mimeType: "application/json",
  },
  async (uri, { name }) => {
    const componentName = Array.isArray(name) ? name[0] : name;
    const pattern = PATTERNS.get(componentName);
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: pattern
            ? JSON.stringify(pattern, null, 2)
            : JSON.stringify({ error: `Pattern '${componentName}' not found` }),
        },
      ],
    };
  }
);

// ─── Start ───────────────────────────────────────────────────────────

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("shadcn-tabler-mcp server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
