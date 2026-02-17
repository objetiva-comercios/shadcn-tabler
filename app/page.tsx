import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen p-8 md:p-16">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            shadcn-tabler Demo
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visual validation of Tabler design tokens applied to shadcn components.
            Toggle between light and dark modes to see the complete theming system in action.
          </p>
        </section>

        {/* Typography Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Typography</h2>
          <div className="space-y-2">
            <h1>Heading 1 - The quick brown fox</h1>
            <h2>Heading 2 - The quick brown fox</h2>
            <h3>Heading 3 - The quick brown fox</h3>
            <h4>Heading 4 - The quick brown fox</h4>
            <p>Body text - The quick brown fox jumps over the lazy dog. Base font size is 0.875rem (14px) to match Tabler.</p>
            <p className="text-sm text-muted-foreground">Small text - Secondary content using muted foreground color.</p>
          </div>
        </section>

        {/* Color Swatches */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="space-y-2">
              <div className="h-20 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-medium">
                Primary
              </div>
              <p className="text-xs text-center text-muted-foreground">#066fd1</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 rounded-md bg-destructive flex items-center justify-center text-destructive-foreground font-medium">
                Danger
              </div>
              <p className="text-xs text-center text-muted-foreground">#d63939</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 rounded-md" style={{backgroundColor: 'var(--tabler-success)', color: 'white'}} >
                <div className="flex items-center justify-center h-full font-medium">Success</div>
              </div>
              <p className="text-xs text-center text-muted-foreground">#2fb344</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 rounded-md" style={{backgroundColor: 'var(--tabler-warning)', color: 'white'}}>
                <div className="flex items-center justify-center h-full font-medium">Warning</div>
              </div>
              <p className="text-xs text-center text-muted-foreground">#f76707</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 rounded-md" style={{backgroundColor: 'var(--tabler-info)', color: 'white'}}>
                <div className="flex items-center justify-center h-full font-medium">Info</div>
              </div>
              <p className="text-xs text-center text-muted-foreground">#4299e1</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((shade) => (
              <div key={shade} className="space-y-1">
                <div
                  className="h-12 w-12 rounded border border-border"
                  style={{backgroundColor: `var(--tabler-gray-${shade})`}}
                />
                <p className="text-xs text-center text-muted-foreground">{shade}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Buttons</h2>
          <div className="flex flex-wrap gap-3">
            <Button>Default</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Badges</h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </section>

        {/* Inputs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Inputs</h2>
          <div className="grid gap-4 max-w-md">
            <Input type="text" placeholder="Text input" />
            <Input type="email" placeholder="Email input" />
            <Input type="password" placeholder="Password input" />
            <Input type="text" placeholder="Disabled input" disabled />
          </div>
        </section>

        {/* Alerts */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Alerts</h2>
          <div className="space-y-3 max-w-2xl">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Info</AlertTitle>
              <AlertDescription>
                This is an informational alert using Tabler design tokens.
              </AlertDescription>
            </Alert>
            <Alert>
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>
                Your changes have been saved successfully.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                Something went wrong. Please try again.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* Cards */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Cards</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description with muted text</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Card content goes here. This demonstrates the Tabler surface tokens applied to shadcn cards.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Stats Card</CardTitle>
                <CardDescription>Monthly revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">$12,450</p>
                <p className="text-sm text-muted-foreground">+15% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>User Info</CardTitle>
                <CardDescription>Profile details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">John Doe</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">john@example.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge>Active</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Theme Info */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Theme System</h2>
          <Card>
            <CardHeader>
              <CardTitle>3-Layer CSS Variable Architecture</CardTitle>
              <CardDescription>Tabler design tokens mapped to shadcn components</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-semibold">Layer 1: Tabler Primitives</p>
                <p className="text-sm text-muted-foreground">Raw values from Tabler source (--tabler-*)</p>
              </div>
              <div>
                <p className="font-semibold">Layer 2: Semantic Meanings</p>
                <p className="text-sm text-muted-foreground">Intent-based tokens (--surface-*, --text-*, --interactive-*)</p>
              </div>
              <div>
                <p className="font-semibold">Layer 3: shadcn Aliases</p>
                <p className="text-sm text-muted-foreground">shadcn-compatible variables (--background, --primary, --card, etc.)</p>
              </div>
              <div className="pt-2 border-t">
                <p className="text-sm">
                  Use the sun/moon toggle in the top-right corner to switch between light and dark modes.
                  Your preference is saved to localStorage and persists across page refreshes.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
