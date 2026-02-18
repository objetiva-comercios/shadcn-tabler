"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AlertCircle, CheckCircle2, Info, ChevronDown, Settings, User, LogOut, HelpCircle, LayoutDashboard, Users, TrendingUp, Eye, ArrowRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

const tableData = [
  { id: 1, name: "Alice Martin", role: "Admin", status: "active", email: "alice@example.com" },
  { id: 2, name: "Bob Chen", role: "Editor", status: "active", email: "bob@example.com" },
  { id: 3, name: "Carol Davis", role: "Viewer", status: "inactive", email: "carol@example.com" },
  { id: 4, name: "David Park", role: "Editor", status: "active", email: "david@example.com" },
  { id: 5, name: "Emma Wilson", role: "Admin", status: "pending", email: "emma@example.com" },
]

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  active: "default",
  inactive: "secondary",
  pending: "outline",
}

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState("")
  const [dialogName, setDialogName] = useState("")

  return (
    <main className="min-h-screen p-8 md:p-16">
      <ThemeToggle />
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
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/overview">
                <LayoutDashboard className="h-4 w-4" />
                Admin Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/showcase">
                <Eye className="h-4 w-4" />
                Component Showcase
              </Link>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <Button asChild variant="ghost" size="sm">
              <Link href="/customers">
                <Users className="h-4 w-4" />
                Customers
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/revenue">
                <TrendingUp className="h-4 w-4" />
                Revenue
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/settings">
                <Settings className="h-4 w-4" />
                Settings
              </Link>
            </Button>
          </div>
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
              <p className="text-xs text-center text-muted-foreground">#f59f00</p>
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

        {/* 1. Buttons */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">1. Buttons</h2>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground font-medium">Variants</p>
            <div className="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
            <p className="text-sm text-muted-foreground font-medium pt-2">Sizes</p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <Button size="sm">Small</Button>
                <span className="text-xs text-muted-foreground">sm (h-8)</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Button>Default</Button>
                <span className="text-xs text-muted-foreground">default (h-9)</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Button size="lg">Large</Button>
                <span className="text-xs text-muted-foreground">lg (h-10)</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Button variant="outline" disabled>Disabled</Button>
                <span className="text-xs text-muted-foreground">disabled</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Inputs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">2. Inputs</h2>
          <div className="grid gap-4 max-w-md">
            <Input type="text" placeholder="Text input" />
            <Input type="email" placeholder="Email input" />
            <Input type="password" placeholder="Password input" />
            <Input type="text" placeholder="Disabled input" disabled />
          </div>
        </section>

        {/* 3. Textarea */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">3. Textarea</h2>
          <div className="grid gap-4 max-w-md">
            <Textarea placeholder="Enter your message here..." rows={4} />
            <Textarea placeholder="Disabled textarea..." disabled rows={3} />
          </div>
        </section>

        {/* 4. Badges */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">4. Badges</h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </section>

        {/* 5. Alerts */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">5. Alerts</h2>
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

        {/* 6. Cards */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">6. Cards</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description with muted text</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Card content goes here. Demonstrates Tabler surface tokens with 4px radius and compact padding.</p>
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

        {/* 7. Table */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">7. Table</h2>
          <Card className="p-0">
            <CardContent className="p-0">
              <Table>
                <TableCaption className="pb-3">Team members and their roles</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tableData.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell className="text-muted-foreground">{user.email}</TableCell>
                      <TableCell>{user.role}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[user.status]}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        {/* 8. Dialog */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">8. Dialog</h2>
          <div className="flex gap-3">
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>Open Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Team Member</DialogTitle>
                  <DialogDescription>
                    Invite a new member to your team. They will receive an email invitation.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input
                      placeholder="Jane Doe"
                      value={dialogName}
                      onChange={(e) => setDialogName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <Input placeholder="jane@example.com" type="email" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setDialogOpen(false)}>
                    Send Invitation
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <p className="text-sm text-muted-foreground self-center">
              Keyboard: Tab to focus trigger, Enter/Space to open, Escape to close.
            </p>
          </div>
        </section>

        {/* 9. Select */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">9. Select</h2>
          <div className="flex flex-wrap items-start gap-6 max-w-2xl">
            <div className="space-y-2">
              <label className="text-sm font-medium">Assign Role</label>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select a role..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                  <SelectItem value="billing">Billing</SelectItem>
                  <SelectItem value="support">Support</SelectItem>
                </SelectContent>
              </Select>
              {selectedRole && (
                <p className="text-xs text-muted-foreground">Selected: <strong>{selectedRole}</strong></p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Time Zone</label>
              <Select>
                <SelectTrigger className="w-56">
                  <SelectValue placeholder="Select timezone..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utc">UTC</SelectItem>
                  <SelectItem value="est">Eastern (EST)</SelectItem>
                  <SelectItem value="pst">Pacific (PST)</SelectItem>
                  <SelectItem value="cet">Central European (CET)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Keyboard: Tab to focus, Space/Enter to open, Arrow keys to navigate, Enter to select, Escape to close.
          </p>
        </section>

        {/* 10. Dropdown Menu */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">10. Dropdown Menu</h2>
          <div className="flex flex-wrap gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Help
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">
                  Filter
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Filter By Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>All Members</DropdownMenuItem>
                <DropdownMenuItem>Active</DropdownMenuItem>
                <DropdownMenuItem>Inactive</DropdownMenuItem>
                <DropdownMenuItem>Pending</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p className="text-sm text-muted-foreground">
            Keyboard: Tab to focus trigger, Enter/Space to open, Arrow keys to navigate, Enter to select, Escape to close.
          </p>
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
  )
}
