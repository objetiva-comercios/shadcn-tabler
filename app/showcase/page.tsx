"use client"

/**
 * Comprehensive component showcase page for visual regression testing.
 * Renders all 46 installable shadcn component families with data-testid attributes.
 * Used by Playwright to generate per-component screenshot baselines.
 */

import * as React from "react"
import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"

// Phase 2 Core
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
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

// Form Controls
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Progress } from "@/components/ui/progress"
import { Calendar } from "@/components/ui/calendar"
import { Toaster } from "@/components/ui/sonner"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"

// Navigation & Overlays
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// Layout & Utility
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"

import { ThemeToggle } from "@/components/theme-toggle"
import {
  AlertCircle,
  Bold,
  ChevronDown,
  Home,
  Italic,
  Settings,
  Underline,
  User,
  FileText,
  LayoutDashboard,
} from "lucide-react"

// ---- Chart config ----
const chartData = [
  { month: "Jan", value: 186 },
  { month: "Feb", value: 305 },
  { month: "Mar", value: 237 },
  { month: "Apr", value: 173 },
  { month: "May", value: 209 },
]

const chartConfig: ChartConfig = {
  value: { label: "Value", color: "var(--primary)" },
}

// ---- Scroll area items ----
const scrollItems = Array.from({ length: 15 }, (_, i) => `Item ${i + 1}`)

// ---- Section wrapper ----
function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section data-testid={id} className="space-y-3 p-4 border rounded-sm bg-card">
      <h2 className="text-base font-semibold text-muted-foreground uppercase tracking-wide">
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function ShowcasePage() {
  const [sliderValue, setSliderValue] = useState([40])
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(new Date())

  // Simple form for Form section
  const form = useForm({ defaultValues: { email: "" } })

  return (
    <TooltipProvider>
      <Toaster />
      <ThemeToggle />
      <main className="min-h-screen p-6">
        <div className="max-w-5xl mx-auto space-y-4">
          <h1 className="text-2xl font-bold">Component Showcase</h1>
          <p className="text-sm text-muted-foreground">
            All 46 installable shadcn component families — visual regression baseline.
          </p>

          {/* ============================================================
              PHASE 2 CORE (10 components)
          ============================================================ */}
          <h2 className="text-lg font-semibold pt-2">Phase 2 Core</h2>

          <Section id="button" title="Button">
            <div className="flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button disabled>Disabled</Button>
            </div>
          </Section>

          <Section id="input" title="Input">
            <div className="grid gap-2 max-w-xs">
              <Input placeholder="Text input" />
              <Input type="email" placeholder="Email input" />
              <Input disabled placeholder="Disabled" />
            </div>
          </Section>

          <Section id="textarea" title="Textarea">
            <div className="max-w-xs">
              <Textarea placeholder="Enter message..." rows={3} />
            </div>
          </Section>

          <Section id="card" title="Card">
            <Card className="max-w-xs">
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description text</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Card body content with Tabler styling.</p>
              </CardContent>
            </Card>
          </Section>

          <Section id="badge" title="Badge">
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </Section>

          <Section id="alert" title="Alert">
            <div className="space-y-2 max-w-md">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Info alert</AlertTitle>
                <AlertDescription>This is an informational message.</AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Something went wrong.</AlertDescription>
              </Alert>
            </div>
          </Section>

          <Section id="table" title="Table">
            <Card className="p-0">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="text-right"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Paweł Kuna</TableCell>
                      <TableCell>UI Designer, Training</TableCell>
                      <TableCell className="text-muted-foreground">paweluna@howstuffworks.com</TableCell>
                      <TableCell className="text-muted-foreground">User</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Jeffie Lewzey</TableCell>
                      <TableCell>Chemical Engineer, Support</TableCell>
                      <TableCell className="text-muted-foreground">jlewzey1@seesaa.net</TableCell>
                      <TableCell className="text-muted-foreground">User</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Mallory Hulme</TableCell>
                      <TableCell>Geologist IV, Support</TableCell>
                      <TableCell className="text-muted-foreground">mhulme2@domainmarket.com</TableCell>
                      <TableCell className="text-muted-foreground">User</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Dunn Slane</TableCell>
                      <TableCell>Research Nurse, Sales</TableCell>
                      <TableCell className="text-muted-foreground">dslane3@epa.gov</TableCell>
                      <TableCell className="text-emerald-600">Owner</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Emmy Levet</TableCell>
                      <TableCell>VP Product Management, Accounting</TableCell>
                      <TableCell className="text-muted-foreground">elevet4@senate.gov</TableCell>
                      <TableCell className="text-muted-foreground">User</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Maryjo Lebarree</TableCell>
                      <TableCell>Civil Engineer, Product Management</TableCell>
                      <TableCell className="text-muted-foreground">mlebarree5@unc.edu</TableCell>
                      <TableCell className="text-muted-foreground">User</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Egan Poetz</TableCell>
                      <TableCell>Research Nurse, Engineering</TableCell>
                      <TableCell className="text-muted-foreground">epoetz6@free.fr</TableCell>
                      <TableCell className="text-primary">Admin</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Kellie Skingley</TableCell>
                      <TableCell>Teacher, Services</TableCell>
                      <TableCell className="text-muted-foreground">kskingley7@columbia.edu</TableCell>
                      <TableCell className="text-emerald-600">Owner</TableCell>
                      <TableCell className="text-right"><a href="#" className="text-primary font-medium text-sm">Edit</a></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Section>

          <Section id="dialog" title="Dialog">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog Title</DialogTitle>
                  <DialogDescription>Dialog description content.</DialogDescription>
                </DialogHeader>
                <p className="text-sm">Dialog body content.</p>
              </DialogContent>
            </Dialog>
          </Section>

          <Section id="select" title="Select">
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="option-1">Option 1</SelectItem>
                <SelectItem value="option-2">Option 2</SelectItem>
                <SelectItem value="option-3">Option 3</SelectItem>
              </SelectContent>
            </Select>
          </Section>

          <Section id="dropdown-menu" title="Dropdown Menu">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Section>

          {/* ============================================================
              FORM CONTROLS (12 components)
          ============================================================ */}
          <h2 className="text-lg font-semibold pt-2">Form Controls</h2>

          <Section id="checkbox" title="Checkbox">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Checkbox id="cb1" defaultChecked />
                <Label htmlFor="cb1">Checked</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="cb2" />
                <Label htmlFor="cb2">Unchecked</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="cb3" disabled />
                <Label htmlFor="cb3" className="text-muted-foreground">Disabled</Label>
              </div>
            </div>
          </Section>

          <Section id="label" title="Label">
            <div className="grid gap-2 max-w-xs">
              <Label htmlFor="label-input">Email address</Label>
              <Input id="label-input" type="email" placeholder="you@example.com" />
            </div>
          </Section>

          <Section id="radio-group" title="Radio Group">
            <RadioGroup defaultValue="option-a">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="option-a" id="ra" />
                <Label htmlFor="ra">Option A</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="option-b" id="rb" />
                <Label htmlFor="rb">Option B</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="option-c" id="rc" />
                <Label htmlFor="rc">Option C</Label>
              </div>
            </RadioGroup>
          </Section>

          <Section id="switch" title="Switch">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Switch defaultChecked id="sw1" />
                <Label htmlFor="sw1">On</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch id="sw2" />
                <Label htmlFor="sw2">Off</Label>
              </div>
            </div>
          </Section>

          <Section id="slider" title="Slider">
            <div className="max-w-xs">
              <Slider
                value={sliderValue}
                onValueChange={setSliderValue}
                min={0}
                max={100}
                step={1}
              />
              <p className="text-xs text-muted-foreground mt-1">Value: {sliderValue[0]}</p>
            </div>
          </Section>

          <Section id="toggle" title="Toggle">
            <div className="flex gap-2">
              <Toggle aria-label="Bold">
                <Bold className="h-4 w-4" />
              </Toggle>
              <Toggle aria-label="Italic" defaultPressed>
                <Italic className="h-4 w-4" />
              </Toggle>
              <Toggle aria-label="Underline" disabled>
                <Underline className="h-4 w-4" />
              </Toggle>
            </div>
          </Section>

          <Section id="toggle-group" title="Toggle Group">
            <ToggleGroup type="multiple" defaultValue={["bold"]}>
              <ToggleGroupItem value="bold" aria-label="Bold">
                <Bold className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="italic" aria-label="Italic">
                <Italic className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="underline" aria-label="Underline">
                <Underline className="h-4 w-4" />
              </ToggleGroupItem>
            </ToggleGroup>
          </Section>

          <Section id="input-otp" title="Input OTP">
            <InputOTP maxLength={6}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </Section>

          <Section id="form" title="Form">
            <Form {...form}>
              <form className="max-w-xs space-y-3">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="you@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="sm">Submit</Button>
              </form>
            </Form>
          </Section>

          <Section id="calendar" title="Calendar">
            <Calendar
              mode="single"
              selected={calendarDate}
              onSelect={setCalendarDate}
              className="rounded-sm border"
            />
          </Section>

          <Section id="progress" title="Progress">
            <div className="max-w-xs space-y-2">
              <Progress value={60} />
              <p className="text-xs text-muted-foreground">60% complete</p>
            </div>
          </Section>

          <Section id="sonner" title="Sonner">
            <p className="text-sm text-muted-foreground">
              Toast notifications via Sonner. Trigger via code — Toaster is mounted at page root.
            </p>
            <Badge variant="outline">Toaster mounted</Badge>
          </Section>

          {/* ============================================================
              NAVIGATION & OVERLAYS (12 components)
          ============================================================ */}
          <h2 className="text-lg font-semibold pt-2">Navigation &amp; Overlays</h2>

          <Section id="accordion" title="Accordion">
            <Accordion type="single" defaultValue="item-1" collapsible className="max-w-md">
              <AccordionItem value="item-1">
                <AccordionTrigger>Section One</AccordionTrigger>
                <AccordionContent>
                  Content for section one. This is expanded by default.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Section Two</AccordionTrigger>
                <AccordionContent>Content for section two.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Section Three</AccordionTrigger>
                <AccordionContent>Content for section three.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </Section>

          <Section id="alert-dialog" title="Alert Dialog">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline">Open Alert Dialog</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Confirm</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Section>

          <Section id="command" title="Command">
            <div className="max-w-xs border rounded-sm">
              <Command>
                <CommandInput placeholder="Search..." />
                <CommandList>
                  <CommandEmpty>No results found.</CommandEmpty>
                  <CommandGroup heading="Actions">
                    <CommandItem>
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </CommandItem>
                    <CommandItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </CommandItem>
                    <CommandItem>
                      <Home className="mr-2 h-4 w-4" />
                      Dashboard
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
            </div>
          </Section>

          <Section id="context-menu" title="Context Menu">
            <ContextMenu>
              <ContextMenuTrigger className="flex items-center justify-center h-24 border-2 border-dashed rounded-sm text-sm text-muted-foreground">
                Right-click here for context menu
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>Open</ContextMenuItem>
                <ContextMenuItem>Edit</ContextMenuItem>
                <ContextMenuItem>Delete</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </Section>

          <Section id="drawer" title="Drawer">
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline">Open Drawer</Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Drawer Title</DrawerTitle>
                  <DrawerDescription>Drawer description content.</DrawerDescription>
                </DrawerHeader>
                <div className="p-4">
                  <p className="text-sm">Drawer body content.</p>
                </div>
              </DrawerContent>
            </Drawer>
          </Section>

          <Section id="hover-card" title="Hover Card">
            <HoverCard>
              <HoverCardTrigger asChild>
                <Button variant="link">Hover over me</Button>
              </HoverCardTrigger>
              <HoverCardContent className="w-64">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold">User Profile</h4>
                  <p className="text-sm text-muted-foreground">
                    Hover card showing additional context on hover.
                  </p>
                </div>
              </HoverCardContent>
            </HoverCard>
          </Section>

          <Section id="menubar" title="Menubar">
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>New</MenubarItem>
                  <MenubarItem>Open</MenubarItem>
                  <MenubarSeparator />
                  <MenubarItem>Save</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>Edit</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>Undo</MenubarItem>
                  <MenubarItem>Redo</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>View</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>Zoom In</MenubarItem>
                  <MenubarItem>Zoom Out</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </Section>

          <Section id="navigation-menu" title="Navigation Menu">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#" className="px-4 py-2 text-sm font-medium">
                    Home
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="p-4 w-48">
                      <p className="text-sm font-medium">All Products</p>
                      <p className="text-xs text-muted-foreground mt-1">Browse our catalog</p>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#" className="px-4 py-2 text-sm font-medium">
                    About
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </Section>

          <Section id="popover" title="Popover">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Open Popover</Button>
              </PopoverTrigger>
              <PopoverContent className="w-56">
                <p className="text-sm font-medium">Popover title</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Popover content displayed on trigger click.
                </p>
              </PopoverContent>
            </Popover>
          </Section>

          <Section id="sheet" title="Sheet">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Open Sheet</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Sheet Title</SheetTitle>
                  <SheetDescription>Sheet sliding panel content.</SheetDescription>
                </SheetHeader>
                <div className="py-4">
                  <p className="text-sm">Sheet body content.</p>
                </div>
              </SheetContent>
            </Sheet>
          </Section>

          <Section id="tabs" title="Tabs">
            <Tabs defaultValue="tab-1" className="max-w-md">
              <TabsList>
                <TabsTrigger value="tab-1">Account</TabsTrigger>
                <TabsTrigger value="tab-2">Security</TabsTrigger>
                <TabsTrigger value="tab-3">Notifications</TabsTrigger>
              </TabsList>
              <TabsContent value="tab-1">
                <p className="text-sm p-2">Account settings content.</p>
              </TabsContent>
              <TabsContent value="tab-2">
                <p className="text-sm p-2">Security settings content.</p>
              </TabsContent>
              <TabsContent value="tab-3">
                <p className="text-sm p-2">Notification preferences.</p>
              </TabsContent>
            </Tabs>
          </Section>

          <Section id="tooltip" title="Tooltip">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">Hover for tooltip</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>This is tooltip content</p>
              </TooltipContent>
            </Tooltip>
          </Section>

          {/* ============================================================
              LAYOUT & UTILITY (12 components)
          ============================================================ */}
          <h2 className="text-lg font-semibold pt-2">Layout &amp; Utility</h2>

          <Section id="aspect-ratio" title="Aspect Ratio">
            <div className="max-w-xs">
              <AspectRatio ratio={16 / 9} className="bg-muted rounded-sm">
                <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                  16:9 aspect ratio
                </div>
              </AspectRatio>
            </div>
          </Section>

          <Section id="avatar" title="Avatar">
            <div className="flex gap-3">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </Section>

          <Section id="breadcrumb" title="Breadcrumb">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Section</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Current Page</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </Section>

          <Section id="carousel" title="Carousel">
            <div className="max-w-xs mx-auto px-12">
              <Carousel>
                <CarouselContent>
                  <CarouselItem>
                    <div className="h-24 bg-muted rounded-sm flex items-center justify-center text-sm">
                      Slide 1
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="h-24 bg-muted rounded-sm flex items-center justify-center text-sm">
                      Slide 2
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="h-24 bg-muted rounded-sm flex items-center justify-center text-sm">
                      Slide 3
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </Section>

          <Section id="chart" title="Chart">
            <ChartContainer config={chartConfig} className="h-40 max-w-xs">
              <BarChart data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="var(--color-value)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </Section>

          <Section id="collapsible" title="Collapsible">
            <Collapsible className="max-w-xs">
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-between">
                  Collapsible Section
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="border rounded-sm p-3 mt-1">
                  <p className="text-sm">Collapsible content area.</p>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </Section>

          <Section id="pagination" title="Pagination">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">2</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#" isActive>3</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </Section>

          <Section id="resizable" title="Resizable">
            <div className="h-32 max-w-md border rounded-sm">
              <ResizablePanelGroup orientation="horizontal">
                <ResizablePanel defaultSize={50}>
                  <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                    Panel A
                  </div>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize={50}>
                  <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                    Panel B
                  </div>
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          </Section>

          <Section id="scroll-area" title="Scroll Area">
            <div className="max-w-xs">
              <ScrollArea className="h-32 border rounded-sm p-3">
                {scrollItems.map((item) => (
                  <div key={item} className="py-1 text-sm border-b last:border-0">
                    {item}
                  </div>
                ))}
              </ScrollArea>
            </div>
          </Section>

          <Section id="separator" title="Separator">
            <div className="space-y-3 max-w-xs">
              <div className="text-sm">Above separator</div>
              <Separator />
              <div className="text-sm">Below separator</div>
              <div className="flex items-center gap-2 h-6">
                <span className="text-sm">Left</span>
                <Separator orientation="vertical" />
                <span className="text-sm">Right</span>
              </div>
            </div>
          </Section>

          <Section id="sidebar" title="Sidebar">
            <div className="h-48 border rounded-sm overflow-hidden">
              <SidebarProvider style={{ "--sidebar-width": "180px" } as React.CSSProperties}>
                <Sidebar collapsible="none" className="relative h-full">
                  <SidebarContent>
                    <SidebarGroup>
                      <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                      <SidebarGroupContent>
                        <SidebarMenu>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <LayoutDashboard className="h-4 w-4" />
                              Dashboard
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <User className="h-4 w-4" />
                              Users
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <FileText className="h-4 w-4" />
                              Reports
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <Settings className="h-4 w-4" />
                              Settings
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        </SidebarMenu>
                      </SidebarGroupContent>
                    </SidebarGroup>
                  </SidebarContent>
                </Sidebar>
              </SidebarProvider>
            </div>
          </Section>

          <Section id="skeleton" title="Skeleton">
            <div className="space-y-2 max-w-xs">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex items-center gap-2 pt-2">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-1 flex-1">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-3 w-32" />
                </div>
              </div>
            </div>
          </Section>

        </div>
      </main>
    </TooltipProvider>
  )
}
