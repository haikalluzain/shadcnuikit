"use client";

import * as React from "react";
import Link from "next/link";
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
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FolderUp,
  ListFilter,
  MoreHorizontal,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  ECOMMERCE_RECENT_ORDERS,
  type RecentOrderRecord,
  type RecentOrderStatus,
} from "@/data/ecommerce";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_META: Record<RecentOrderStatus, { label: string; dot: string }> = {
  paid: { label: "Paid", dot: "bg-emerald-500" },
  success: { label: "Delivered", dot: "bg-emerald-500" },
  processing: { label: "Processing", dot: "bg-amber-500" },
  failed: { label: "Failed", dot: "bg-red-500" },
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function EcommerceRecentOrdersCard() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 8,
  });

  const columns = React.useMemo<LegacyColumnDef<RecentOrderRecord>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Order",
        cell: ({ row }) => (
          <div className="min-w-0">
            <Link
              href="/dashboard/pages/orders/detail"
              className="font-medium hover:underline"
            >
              #{row.original.id}
            </Link>
            <p className="truncate text-xs text-muted-foreground">
              {row.original.product.name}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "customer",
        header: "Customer",
        cell: ({ row }) => {
          const { name, image } = row.original.customer;
          const initials = name
            .split(" ")
            .map((p) => p[0])
            .join("")
            .toUpperCase();
          return (
            <div className="flex items-center gap-2.5">
              <Avatar className="size-7">
                <AvatarImage src={image} alt={name} decoding="sync" />
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
              <span className="truncate">{name}</span>
            </div>
          );
        },
        filterFn: (row, _columnId, filterValue) => {
          const q = String(filterValue).toLowerCase();
          return (
            row.original.customer.name.toLowerCase().includes(q) ||
            String(row.original.id).includes(q) ||
            row.original.product.name.toLowerCase().includes(q)
          );
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        size: 130,
        filterFn: (row, _columnId, filterValue) =>
          !filterValue || row.original.status === filterValue,
        cell: ({ row }) => {
          const meta = STATUS_META[row.original.status];
          return (
            <span className="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs font-medium">
              <span className={cn("size-1.5 rounded-full", meta.dot)} />
              {meta.label}
            </span>
          );
        },
      },
      {
        accessorKey: "amount",
        size: 120,
        header: ({ column }) => (
          <div className="text-end">
            <Button
              type="button"
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
              className="h-auto p-0! text-xs font-medium hover:bg-transparent!"
            >
              Amount
              <ArrowUpDown className="size-3" />
            </Button>
          </div>
        ),
        cell: ({ row }) => (
          <div className="text-end font-medium tabular-nums">
            {currencyFormatter.format(row.original.amount)}
          </div>
        ),
      },
      {
        id: "actions",
        enableHiding: false,
        size: 48,
        header: () => null,
        cell: ({ row }) => {
          const order = row.original;
          return (
            <div className="text-end">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button type="button" variant="ghost" size="icon-sm" />
                  }
                >
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={() => {
                        void navigator.clipboard?.writeText(String(order.id));
                        toast.success(`Copied order #${order.id}`);
                      }}
                    >
                      Copy order ID
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        toast.info(`Customer: ${order.customer.name}`)
                      }
                    >
                      View customer
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      render={<Link href="/dashboard/pages/orders/detail" />}
                    >
                      View payment details
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        },
      },
    ],
    []
  );

  const table = useLegacyTable({
    data: ECOMMERCE_RECENT_ORDERS,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      pagination,
    },
  });

  const filteredCount = table.getFilteredRowModel().rows.length;
  const startRow =
    filteredCount === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const endRow = Math.min(
    (pagination.pageIndex + 1) * pagination.pageSize,
    filteredCount
  );
  const activeStatus =
    (table.getColumn("status")?.getFilterValue() as RecentOrderStatus | "") ??
    "";

  return (
    <Card className="xl:col-span-7">
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
        <CardDescription>
          {ECOMMERCE_RECENT_ORDERS.length} orders in the last 30 days
        </CardDescription>
        <CardAction className="flex items-center gap-2 @max-md/card:w-full">
          <InputGroup className="h-8 w-56 @max-md/card:w-auto @max-md/card:flex-1">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Search orders..."
              value={
                (table.getColumn("customer")?.getFilterValue() as string) ?? ""
              }
              onChange={(e) => {
                table.getColumn("customer")?.setFilterValue(e.target.value);
                table.setPageIndex(0);
              }}
            />
          </InputGroup>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="outline" />}
            >
              <ListFilter />
              {activeStatus ? STATUS_META[activeStatus].label : "Status"}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={activeStatus}
                onValueChange={(val) => {
                  table.getColumn("status")?.setFilterValue(val || undefined);
                  table.setPageIndex(0);
                }}
              >
                <DropdownMenuRadioItem value="">
                  All statuses
                </DropdownMenuRadioItem>
                {(Object.keys(STATUS_META) as RecentOrderStatus[]).map(
                  (key) => (
                    <DropdownMenuRadioItem key={key} value={key}>
                      {STATUS_META[key].label}
                    </DropdownMenuRadioItem>
                  )
                )}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button type="button" variant="outline" className="ms-auto" />
              }
            >
              <FolderUp />
              <span className="hidden lg:inline">Export</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Recent Orders (Excel).")}
                >
                  Excel
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Recent Orders (PDF).")}
                >
                  PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[640px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    style={{
                      width:
                        header.getSize() !== 150 ? header.getSize() : undefined,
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
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-2.5">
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
                  No orders found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between gap-2 border-t px-(--card-spacing) py-3">
          <p className="text-xs text-muted-foreground tabular-nums">
            {startRow} - {endRow} of {filteredCount} orders
          </p>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">Previous page</span>
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Next page</span>
              <ChevronRight />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
