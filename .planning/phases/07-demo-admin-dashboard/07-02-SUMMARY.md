---
phase: 07-demo-admin-dashboard
plan: 02
subsystem: customers-and-revenue-pages
tags: [tanstack-table, data-table, customers, revenue, recharts, sorting, filtering, pagination, row-selection]
dependency_graph:
  requires:
    - 07-01 (dashboard layout shell, mock data, StatCard component)
  provides:
    - generic-data-table-component
    - customers-page
    - revenue-page
  affects:
    - components/dashboard/data-table.tsx
    - app/(dashboard)/customers/page.tsx
    - app/(dashboard)/revenue/page.tsx
tech_stack:
  added: []
  patterns:
    - useReactTable with getCoreRowModel + getSortedRowModel + getFilteredRowModel + getPaginationRowModel
    - Generic ColumnDef<TData, TValue> column definitions with flexRender
    - LineChart with dual Y-axis (revenue + subscriptions)
    - AreaChart with linearGradient fill
    - BarChart with rounded bars for subscription counts
key_files:
  created:
    - components/dashboard/data-table.tsx
    - app/(dashboard)/customers/page.tsx
    - app/(dashboard)/revenue/page.tsx
  modified: []
decisions:
  - "DataTable generic type params <TData, TValue> allow reuse across any data shape without type casting"
  - "searchKey prop binds Input to a specific column filter — simpler API than exposing column filter state directly"
  - "MRR column right-aligns numeric values per table convention; sort icons use opacity-40 for unsorted state"
  - "Revenue page LineChart uses dual Y-axis: left for revenue ($k), right for raw subscription count"
  - "Revenue breakdown table uses native shadcn Table (not TanStack) — static 12-row display needs no interactivity"
  - "Totals/Averages footer row uses bg-muted/30 + border-t-2 to visually separate from data rows"
metrics:
  duration: "8m"
  completed: "2026-02-18"
  tasks: 2
  files: 3
---

# Phase 7 Plan 02: Customers + Revenue Pages Summary

TanStack Table wrapper with sorting, filtering, pagination, row selection — plus a 52-row customers page and a revenue analytics page with 3 charts and a 12-month breakdown table.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | DataTable component and customers page with TanStack Table | 64db00f | components/dashboard/data-table.tsx, app/(dashboard)/customers/page.tsx |
| 2 | Revenue analytics page with charts and breakdown table | 3e1912a | app/(dashboard)/revenue/page.tsx |

## What Was Built

### DataTable Component (`components/dashboard/data-table.tsx`)

- Generic `DataTable<TData, TValue>` with props: `columns`, `data`, `searchKey`, `searchPlaceholder`
- State: `SortingState`, `ColumnFiltersState`, `RowSelectionState`, `PaginationState` (pageSize 10)
- All 4 row models: getCoreRowModel + getSortedRowModel + getFilteredRowModel + getPaginationRowModel
- Toolbar: search Input (bound to column filter) + selected row count display
- Sort indicators on clickable headers: ArrowUpDown (none) → ArrowUp (asc) → ArrowDown (desc)
- Table wrapped in `Card` with `CardContent p-0` for flush edges
- Empty state: "No results." row spanning all columns
- Pagination bar: "Page X of Y" + Previous/Next buttons with disabled states

### Customers Page (`app/(dashboard)/customers/page.tsx`)

- 52 customer rows with 8 columns: Select, Name, Email, Company, Plan, MRR, Status, Joined
- Plan column: Badge variants (enterprise=default, pro=secondary, starter/free=outline)
- Status column: colored Badge via className override (active=emerald, churned=red, trial=amber)
- MRR column: `$XX.XX` formatted, right-aligned
- Joined column: `date-fns format()` → "MMM d, yyyy"
- Select-all checkbox in header, per-row checkboxes with `indeterminate` state support
- Search by name, sortable: Name, Email, MRR, Joined

### Revenue Page (`app/(dashboard)/revenue/page.tsx`)

- 3 stat cards: Total Revenue ($516,700), Average MRR ($43,058), Growth Rate (+47.2%)
- Full-width LineChart "Revenue Over Time" with dual Y-axis: Revenue ($k, left) + Subscriptions (right, dashed)
- AreaChart "Monthly Recurring Revenue" with `var(--primary)` gradient fill
- BarChart "New Subscriptions" with rounded bars
- Static 12-month breakdown table: Month, Revenue, Users, Subscriptions, MRR/User columns
- Totals/Averages footer row with `border-t-2 bg-muted/30` separator styling

## Verification

- `npx tsc --noEmit` — 0 errors (verified twice: after Task 1 and Task 2)
- `npm run build` — compiled successfully, /customers, /revenue, /overview all generated as static routes
- Sidebar already had `/customers` and `/revenue` nav links from Phase 07-01
- All Recharts charts use `var(--primary)`, `var(--border)`, `var(--muted-foreground)` CSS variables for theme compatibility

## Deviations from Plan

None — plan executed exactly as written.

## Self-Check: PASSED

Files verified:
- FOUND: components/dashboard/data-table.tsx
- FOUND: app/(dashboard)/customers/page.tsx
- FOUND: app/(dashboard)/revenue/page.tsx

Commits verified:
- FOUND: 64db00f
- FOUND: 3e1912a
