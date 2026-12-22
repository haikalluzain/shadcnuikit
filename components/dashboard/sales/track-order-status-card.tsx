"use client";

import * as React from "react";
import {
  flexRender,
  type ColumnFiltersState,
  type SortingState,
} from "@tanstack/react-table";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy";
import { ArrowDown, ArrowUp, ChevronDown, FolderUp } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  TRACK_ORDER_ROWS,
  TRACK_ORDER_SUMMARY,
  type TrackOrderRecord,
  type TrackOrderStatusType,
} from "@/data/sales";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_DOTS: Record<TrackOrderStatusType, string> = {
  completed: "bg-emerald-500",
  "new-order": "bg-sky-500",
  "in-progress": "bg-amber-500",
  "on-hold": "bg-muted-foreground/50",
  return: "bg-red-500",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function SalesTrackOrderStatusCard() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] = React.useState<
    Record<string, boolean>
  >({});

  const columns = React.useMemo<LegacyColumnDef<TrackOrderRecord>[]>(
    () => [
      {
        accessorKey: "id",
        header: "ID",
        size: 80,
      },
      {
        accessorKey: "customerName",
        header: "Customer Name",
        cell: ({ row }) => (
          <div className="truncate font-medium">
            {row.original.customerName}
          </div>
        ),
      },
      {
        accessorKey: "items",
        size: 110,
        header: "Qty Items",
        cell: ({ row }) => (
          <span className="text-muted-foreground tabular-nums">
            {row.original.items} Items
          </span>
        ),
      },
      {
        accessorKey: "amount",
        size: 110,
        header: "Amount",
        cell: ({ row }) => (
          <span className="font-medium tabular-nums">
            {currencyFormatter.format(row.original.amount)}
          </span>
        ),
      },
      {
        accessorKey: "paymentMethod",
        size: 160,
        header: "Payment Method",
        cell: ({ row }) => (
          <span className="text-muted-foreground">
            {row.original.paymentMethod}
          </span>
        ),
      },
      {
        accessorKey: "status",
        size: 130,
        header: "Status",
        cell: ({ row }) => {
          const status = row.original.status;
          return (
            <span className="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap capitalize">
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  STATUS_DOTS[status] ?? "bg-muted-foreground/50"
                )}
              />
              {status.replace("-", " ")}
            </span>
          );
        },
      },
    ],
    []
  );

  const table = useLegacyTable({
    data: TRACK_ORDER_ROWS,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
    },
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 6,
      },
    },
  });

  const { pageIndex, pageSize } = table.getState().pagination;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const startRow = filteredCount === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, filteredCount);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Track Order Status</CardTitle>
        <CardDescription>
          Analyze growth and changes in visitor patterns
        </CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="outline" />}
            >
              <FolderUp />
              <span className="hidden lg:inline">Export</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Order Status (Excel).")}
                >
                  Excel
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Order Status (PDF).")}
                >
                  PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <div className="grid gap-4 p-(--card-spacing) md:grid-cols-2 lg:grid-cols-4">
          {TRACK_ORDER_SUMMARY.map((item) => (
            <div key={item.label} className="space-y-2">
              <div className="font-display text-2xl tabular-nums">
                {item.value}
              </div>
              <div className="flex gap-2">
                <div className="text-sm text-muted-foreground">
                  {item.label}
                </div>
                <div
                  className={cn(
                    "flex items-center gap-0.5 text-xs",
                    item.positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  )}
                >
                  {item.positive ? (
                    <ArrowUp className="size-3" />
                  ) : (
                    <ArrowDown className="size-3" />
                  )}
                  {item.change}
                </div>
              </div>
              <Progress
                value={item.progress}
                trackClassName="h-1.5 bg-muted"
              />
            </div>
          ))}
        </div>

        <div>
          <div className="flex min-h-14 items-center gap-2 border-y px-(--card-spacing) py-3">
            <Input
              placeholder="Filter orders..."
              value={
                (table.getColumn("customerName")?.getFilterValue() as string) ??
                ""
              }
              onChange={(e) =>
                table.getColumn("customerName")?.setFilterValue(e.target.value)
              }
              className="max-w-sm"
            />

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className="ml-auto"
                  />
                }
              >
                Columns <ChevronDown />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  {table
                    .getAllColumns()
                    .filter((column) => column.getCanHide())
                    .map((column) => (
                      <DropdownMenuCheckboxItem
                        key={column.id}
                        className="capitalize"
                        checked={column.getIsVisible()}
                        onCheckedChange={(value) =>
                          column.toggleVisibility(Boolean(value))
                        }
                      >
                        {column.id}
                      </DropdownMenuCheckboxItem>
                    ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Table className="min-w-[760px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      style={{
                        width:
                          header.getSize() !== 150
                            ? header.getSize()
                            : undefined,
                      }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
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
                    className="h-24 text-center"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <div className="flex items-center justify-end gap-2 border-t px-(--card-spacing) py-3">
            <div className="flex-1 text-sm text-muted-foreground tabular-nums">
              {startRow} - {endRow} of {filteredCount} orders
            </div>
            <div className="space-x-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Previous
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
