"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  PaginationState,
  RowSelectionState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchKey?: string;
  searchPlaceholder?: string;
  title?: string;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  searchKey,
  searchPlaceholder = "Search...",
  title,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] =
    React.useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 8,
  });

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      rowSelection,
      pagination,
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const selectedCount = table.getFilteredSelectedRowModel().rows.length;
  const totalCount = table.getFilteredRowModel().rows.length;
  const currentPage = table.getState().pagination.pageIndex;
  const totalPages = table.getPageCount();
  const pageStart = currentPage * table.getState().pagination.pageSize + 1;
  const pageEnd = Math.min(
    (currentPage + 1) * table.getState().pagination.pageSize,
    totalCount
  );

  // Build page items for pagination
  const pageItems: Array<{ type: "page"; index: number } | { type: "ellipsis"; key: string }> = [];
  for (let i = 0; i < totalPages; i++) {
    const show =
      i === 0 || i === totalPages - 1 || Math.abs(i - currentPage) <= 1;
    const isEllipsisBefore = i === currentPage - 2 && currentPage > 2;
    const isEllipsisAfter =
      i === currentPage + 2 && currentPage < totalPages - 3;

    if (isEllipsisBefore || isEllipsisAfter) {
      pageItems.push({ type: "ellipsis", key: `ellipsis-${i}` });
    } else if (show) {
      pageItems.push({ type: "page", index: i });
    }
  }

  return (
    <Card className="p-0 gap-0">
      {/* Card title — Tabler pattern: title inside the card */}
      {title && (
        <CardHeader className="border-b px-5 py-4">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}

      {/* Toolbar — search + info, inside the card */}
      <div className="flex items-center justify-between gap-4 px-5 py-3">
        {searchKey ? (
          <Input
            placeholder={searchPlaceholder}
            value={
              (table.getColumn(searchKey)?.getFilterValue() as string) ?? ""
            }
            onChange={(e) =>
              table.getColumn(searchKey)?.setFilterValue(e.target.value)
            }
            className="max-w-sm"
          />
        ) : (
          <div />
        )}
        <span className="ml-auto text-sm text-muted-foreground whitespace-nowrap">
          {selectedCount > 0
            ? `${selectedCount} of ${totalCount} row(s) selected`
            : `${totalCount} entries`}
        </span>
      </div>

      {/* Table — flush inside the card */}
      <div className="overflow-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const sortDir = header.column.getIsSorted();
                  return (
                    <TableHead
                      key={header.id}
                      className={canSort ? "cursor-pointer select-none" : ""}
                      onClick={
                        canSort
                          ? header.column.getToggleSortingHandler()
                          : undefined
                      }
                    >
                      {header.isPlaceholder ? null : (
                        <div className="flex items-center gap-1.5">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {canSort && (
                            <span className="text-muted-foreground">
                              {sortDir === "asc" ? (
                                <ArrowUp className="h-3.5 w-3.5" />
                              ) : sortDir === "desc" ? (
                                <ArrowDown className="h-3.5 w-3.5" />
                              ) : (
                                <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination footer — Tabler pattern: matching showcase Pagination component */}
      <nav
        role="navigation"
        aria-label="pagination"
        className="flex items-center justify-between px-5 py-3 border-t"
      >
        <span className="text-sm text-muted-foreground">
          Showing {pageStart} to {pageEnd} of {totalCount} entries
        </span>
        <ul className="flex flex-row items-center gap-1">
          {/* Previous */}
          <li>
            <button
              type="button"
              aria-label="Go to previous page"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
              className={cn(
                buttonVariants({ variant: "ghost", size: "default" }),
                "gap-1 px-2.5"
              )}
            >
              <ChevronLeft className="size-4" />
              <span className="hidden sm:block">Previous</span>
            </button>
          </li>

          {/* Page numbers */}
          {pageItems.map((item) =>
            item.type === "ellipsis" ? (
              <li key={item.key}>
                <span className="flex size-9 items-center justify-center">
                  <MoreHorizontal className="size-4" />
                  <span className="sr-only">More pages</span>
                </span>
              </li>
            ) : (
              <li key={item.index}>
                <button
                  type="button"
                  aria-current={item.index === currentPage ? "page" : undefined}
                  onClick={() => table.setPageIndex(item.index)}
                  className={cn(
                    buttonVariants({
                      variant: item.index === currentPage ? "default" : "ghost",
                      size: "icon",
                    })
                  )}
                >
                  {item.index + 1}
                </button>
              </li>
            )
          )}

          {/* Next */}
          <li>
            <button
              type="button"
              aria-label="Go to next page"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
              className={cn(
                buttonVariants({ variant: "ghost", size: "default" }),
                "gap-1 px-2.5"
              )}
            >
              <span className="hidden sm:block">Next</span>
              <ChevronRight className="size-4" />
            </button>
          </li>
        </ul>
      </nav>
    </Card>
  );
}
