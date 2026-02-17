import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="flex flex-col items-center gap-8 max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          shadcn-tabler
        </h1>
        <p className="text-lg text-muted-foreground">
          A skill and MCP server that transforms all shadcn components to match the Tabler aesthetic.
          Full Tabler look and feel while retaining shadcn functionality.
        </p>
        <Button>Test Button</Button>
      </div>
    </main>
  );
}
