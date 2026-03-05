import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const PROJECT_DIR =
  process.env.SHADCN_TABLER_DIR || join(process.cwd(), "..");

export function readComponent(name: string): { found: boolean; source: string } {
  const fileName = name.endsWith(".tsx") ? name : `${name}.tsx`;
  const filePath = join(PROJECT_DIR, "components/ui", fileName);

  if (!existsSync(filePath)) {
    return { found: false, source: "" };
  }

  return { found: true, source: readFileSync(filePath, "utf-8") };
}

export function listComponents(): string[] {
  const dir = join(PROJECT_DIR, "components/ui");
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(".tsx", ""));
}

export function readReferenceDoc(name: string): { found: boolean; content: string } {
  const paths: Record<string, string> = {
    "transformation-patterns": ".claude/skills/tabler/references/transformation-patterns.md",
    "token-mapping": ".claude/skills/tabler/references/token-mapping.md",
    "universal-patterns": ".claude/skills/tabler/references/universal-patterns.md",
    "skill": ".claude/skills/tabler/SKILL.md",
    "globals-css": "app/globals.css",
  };

  const relPath = paths[name];
  if (!relPath) {
    return { found: false, content: "" };
  }

  const filePath = join(PROJECT_DIR, relPath);
  if (!existsSync(filePath)) {
    return { found: false, content: "" };
  }

  return { found: true, content: readFileSync(filePath, "utf-8") };
}
