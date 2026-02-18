"use client"

/**
 * Showcase layout — conditionally resets Tabler CSS variables to stock shadcn defaults.
 * When ?vanilla=true is in the URL, injects a <style> block that overrides the Tabler
 * 3-layer variable system at the :root level, restoring shadcn's stock neutral theme.
 */

import * as React from "react"
import { Suspense } from "react"
import { useSearchParams } from "next/navigation"

// Stock shadcn neutral theme defaults (from `npx shadcn@latest init` with neutral base color).
// These values restore the pre-Tabler appearance for visual comparison.
const SHADCN_VANILLA_CSS = `
:root {
  /* Radius — shadcn default (0.5rem base, calculated sm/md/lg) */
  --radius: 0.5rem;

  /* Core semantic colors — HSL values from shadcn neutral theme */
  --background: hsl(0 0% 100%);
  --foreground: hsl(240 10% 3.9%);

  --card: hsl(0 0% 100%);
  --card-foreground: hsl(240 10% 3.9%);

  --popover: hsl(0 0% 100%);
  --popover-foreground: hsl(240 10% 3.9%);

  --primary: hsl(240 5.9% 10%);
  --primary-foreground: hsl(0 0% 98%);

  --secondary: hsl(240 4.8% 95.9%);
  --secondary-foreground: hsl(240 5.9% 10%);

  --muted: hsl(240 4.8% 95.9%);
  --muted-foreground: hsl(240 3.8% 46.1%);

  --accent: hsl(240 4.8% 95.9%);
  --accent-foreground: hsl(240 5.9% 10%);

  --destructive: hsl(0 84.2% 60.2%);
  --destructive-foreground: hsl(0 0% 98%);

  --border: hsl(240 5.9% 90%);
  --input: hsl(240 5.9% 90%);
  --ring: hsl(240 10% 3.9%);

  /* Chart colors — shadcn defaults */
  --chart-1: hsl(12 76% 61%);
  --chart-2: hsl(173 58% 39%);
  --chart-3: hsl(197 37% 24%);
  --chart-4: hsl(43 74% 66%);
  --chart-5: hsl(27 87% 67%);

  /* Sidebar colors — shadcn defaults */
  --sidebar: hsl(0 0% 98%);
  --sidebar-foreground: hsl(240 5.3% 26.1%);
  --sidebar-primary: hsl(240 5.9% 10%);
  --sidebar-primary-foreground: hsl(0 0% 98%);
  --sidebar-accent: hsl(240 4.8% 95.9%);
  --sidebar-accent-foreground: hsl(240 5.9% 10%);
  --sidebar-border: hsl(220 13% 91%);
  --sidebar-ring: hsl(217.2 91.2% 59.8%);
}
`

function VanillaStyleInjector() {
  const searchParams = useSearchParams()
  const isVanilla = searchParams.get("vanilla") === "true"

  if (!isVanilla) return null

  return <style dangerouslySetInnerHTML={{ __html: SHADCN_VANILLA_CSS }} />
}

export default function ShowcaseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Suspense fallback={null}>
        <VanillaStyleInjector />
      </Suspense>
      {children}
    </>
  )
}
