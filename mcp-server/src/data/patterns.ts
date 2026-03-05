import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface ClassReplacement {
  from: string;
  to: string;
  note: string;
}

export interface ComponentPattern {
  name: string;
  status: "CONFIRMED";
  classReplacements: ClassReplacement[];
  noChanges: boolean;
}

const PROJECT_DIR =
  process.env.SHADCN_TABLER_DIR || join(process.cwd(), "..");

function parseTransformationPatterns(): Map<string, ComponentPattern> {
  const filePath = join(
    PROJECT_DIR,
    ".claude/skills/tabler/references/transformation-patterns.md"
  );
  const content = readFileSync(filePath, "utf-8");
  const map = new Map<string, ComponentPattern>();

  const lines = content.split("\n");
  let currentComponent: string | null = null;
  let replacements: ClassReplacement[] = [];
  let noChanges = false;

  function flush() {
    if (currentComponent) {
      map.set(currentComponent, {
        name: currentComponent,
        status: "CONFIRMED",
        classReplacements: replacements,
        noChanges,
      });
    }
    replacements = [];
    noChanges = false;
  }

  for (const line of lines) {
    // Match ### ComponentName headers
    const headerMatch = line.match(/^###\s+(.+)$/);
    if (headerMatch) {
      flush();
      currentComponent = headerMatch[1].trim().toLowerCase().replace(/\s+/g, "-");
      continue;
    }

    if (!currentComponent) continue;

    // Check for "No changes needed"
    if (line.includes("No changes needed") || line.includes("no changes needed")) {
      noChanges = true;
      continue;
    }

    // Parse replacement lines: - `old` → `new` (note)
    const replMatch = line.match(
      /^-\s+(?:`([^`]+)`|(.+?))\s*→\s*(?:`([^`]+)`|(.+?))\s*(?:\(([^)]+)\))?$/
    );
    if (replMatch) {
      const from = replMatch[1] || replMatch[2] || "";
      const to = replMatch[3] || replMatch[4] || "";
      const note = replMatch[5] || "";
      replacements.push({ from: from.trim(), to: to.trim(), note: note.trim() });
      continue;
    }

    // Parse lines like: - ComponentPart: `old` → `new` (note)
    const subMatch = line.match(
      /^-\s+`?(\w[\w\s]*?)`?:\s*(?:`([^`]+)`|(.+?))\s*→\s*(?:`([^`]+)`|(.+?))\s*(?:\(([^)]+)\))?$/
    );
    if (subMatch) {
      const prefix = subMatch[1].trim();
      const from = subMatch[2] || subMatch[3] || "";
      const to = subMatch[4] || subMatch[5] || "";
      const note = subMatch[6] || `${prefix}`;
      replacements.push({ from: from.trim(), to: to.trim(), note: note.trim() });
      continue;
    }

    // Parse lines with bold keep: - Shadow: `shadow-lg` — **keep** (reason)
    const keepMatch = line.match(
      /^-\s+(?:`?(\w[\w\s]*?)`?:)?\s*`([^`]+)`\s*—?\s*\*\*keep\*\*\s*(?:\(([^)]+)\))?/i
    );
    if (keepMatch) {
      const val = keepMatch[2].trim();
      const note = keepMatch[3] || "keep as-is";
      replacements.push({ from: val, to: val, note: `KEEP: ${note.trim()}` });
    }
  }

  flush();
  return map;
}

// Parse at module load time
export const PATTERNS = parseTransformationPatterns();

// Universal fallback rules for components not in the confirmed set
export const UNIVERSAL_PATTERNS: ClassReplacement[] = [
  { from: "rounded-xl", to: "rounded-md", note: "never use xl for Tabler" },
  { from: "rounded-lg", to: "rounded-sm", note: "interactive elements use 4px" },
  { from: "h-10", to: "h-9", note: "large variant height compaction" },
  { from: "h-9", to: "h-8", note: "default interactive height (32px)" },
  { from: "h-8", to: "h-7", note: "small variant height compaction" },
  { from: "shadow-2xl", to: "shadow-xl", note: "reduce 1 level" },
  { from: "shadow-xl", to: "shadow-lg", note: "reduce 1 level" },
  { from: "shadow-md", to: "shadow-sm", note: "reduce 1 level" },
  { from: "shadow-sm", to: "shadow", note: "Tabler default card shadow" },
  { from: "bg-transparent", to: "bg-white dark:bg-input", note: "form controls need explicit bg" },
  { from: "dark:bg-input/30", to: "dark:bg-input", note: "solid dark mode bg" },
  { from: "py-6", to: "py-4", note: "card outer padding" },
  { from: "px-6", to: "px-4", note: "card outer padding" },
  { from: "p-3", to: "p-2", note: "table cell padding" },
  { from: "gap-6", to: "gap-4", note: "card content gaps" },
  { from: "text-base md:text-sm", to: "text-sm", note: "Tabler 14px body text" },
];
