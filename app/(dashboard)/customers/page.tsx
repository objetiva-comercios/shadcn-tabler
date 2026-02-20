"use client";

import * as React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

import { Customer, customers } from "@/lib/mock-data/customers";
import { DataTable } from "@/components/dashboard/data-table";
import { BreadcrumbNav } from "@/components/dashboard/breadcrumb-nav";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

const planVariantMap: Record<
  Customer["plan"],
  "default" | "secondary" | "outline"
> = {
  enterprise: "default",
  pro: "secondary",
  starter: "outline",
  free: "outline",
};

const statusClassMap: Record<Customer["status"], string> = {
  active: "text-emerald-700 border-emerald-200 bg-emerald-50",
  churned: "text-red-700 border-red-200 bg-red-50",
  trial: "text-amber-700 border-amber-200 bg-amber-50",
};

const columns: ColumnDef<Customer>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
            ? "indeterminate"
            : false
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableColumnFilter: false,
  },
  {
    accessorKey: "name",
    header: "Name",
    enableSorting: true,
  },
  {
    accessorKey: "email",
    header: "Email",
    enableSorting: true,
  },
  {
    accessorKey: "company",
    header: "Company",
    enableSorting: false,
  },
  {
    accessorKey: "plan",
    header: "Plan",
    enableSorting: false,
    cell: ({ row }) => {
      const plan = row.getValue<Customer["plan"]>("plan");
      return (
        <Badge variant={planVariantMap[plan]} className="capitalize">
          {plan}
        </Badge>
      );
    },
  },
  {
    accessorKey: "mrr",
    header: "MRR",
    enableSorting: true,
    cell: ({ row }) => {
      const mrr = row.getValue<number>("mrr");
      return (
        <div className="text-right font-medium">
          ${mrr.toFixed(2)}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    cell: ({ row }) => {
      const status = row.getValue<Customer["status"]>("status");
      return (
        <Badge
          variant="outline"
          className={`capitalize ${statusClassMap[status]}`}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "joinedAt",
    header: "Joined",
    enableSorting: true,
    cell: ({ row }) => {
      const dateStr = row.getValue<string>("joinedAt");
      return format(new Date(dateStr), "MMM d, yyyy");
    },
  },
];

export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <BreadcrumbNav
        items={[
          { label: "Dashboard", href: "/overview" },
          { label: "Customers" },
        ]}
      />

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
        <p className="text-muted-foreground">Manage your customer base</p>
      </div>

      <DataTable
        columns={columns}
        data={customers}
        searchKey="name"
        searchPlaceholder="Search customers..."
        title="Customers"
      />
    </div>
  );
}
