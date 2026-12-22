"use client";

import * as React from "react";
import Link from "next/link";
import {
  flexRender,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy";
import { format, parseISO } from "date-fns";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  DollarSign,
  Download,
  MoreHorizontal,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  ORDERS_DATA,
  type OrderRecord,
  type OrderStatus,
} from "@/data/ecommerce-pages";
import {
  DataTableFilters,
  matchesFilterRules,
  type ActiveFilterRule,
  type FilterFieldConfig,
} from "@/components/shared/data-table-filters";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ORDER_STATUSES: { value: OrderStatus; label: string; dot: string }[] = [
  { value: "pending", label: "Pending", dot: "bg-amber-500" },
  { value: "shipped", label: "Shipped", dot: "bg-sky-500" },
  { value: "delivered", label: "Delivered", dot: "bg-emerald-500" },
  { value: "cancelled", label: "Cancelled", dot: "bg-red-500" },
];

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "search",
    label: "Search",
    type: "text",
    placeholder: "Order, product, customer...",
    icon: <Search />,
  },
  {
    id: "type",
    label: "Type",
    type: "select",
    options: [
      { value: "Sale", label: "Sale" },
      { value: "Refund", label: "Refund" },
    ],
    icon: <ArrowLeftRight />,
  },
  { id: "price", label: "Price", type: "number", icon: <DollarSign /> },
];

const COLUMN_LABELS: Record<string, string> = {
  id: "Order",
  product_name: "Product",
  customer: "Customer",
  type: "Type",
  price: "Price",
  date: "Date",
  status: "Status",
};

const PAGE_SIZE_ITEMS = [
  { value: "5", label: "5" },
  { value: "10", label: "10" },
  { value: "25", label: "25" },
];

function SortableColumnButton({
  label,
  sorted,
  onClick,
}: {
  label: string;
  sorted: false | "asc" | "desc";
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={onClick}
      className="-ms-2 h-7 px-2 text-xs font-medium text-muted-foreground hover:text-foreground"
    >
      {label}
      {sorted === "asc" ? (
        <ArrowUp className="size-3" />
      ) : sorted === "desc" ? (
        <ArrowDown className="size-3" />
      ) : (
        <ArrowUpDown className="size-3 opacity-60" />
      )}
    </Button>
  );
}

export function OrderListTable() {
  const [orders, setOrders] = React.useState<OrderRecord[]>(ORDERS_DATA);
  const [statusTab, setStatusTab] = React.useState<string>("all");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<Record<string, boolean>>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const filteredData = React.useMemo(
    () =>
      orders
        .filter((o) => statusTab === "all" || o.status === statusTab)
        .filter((o) =>
          matchesFilterRules(o, filterRules, (item, fieldId) =>
            fieldId === "search"
              ? `#${item.id} ${item.product_name} ${item.customer.name} ${item.customer.email}`
              : item[fieldId as keyof OrderRecord]
          )
        ),
    [orders, statusTab, filterRules]
  );

  const handleDeleteOne = React.useCallback((id: number) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    toast.success(`Deleted order #${id}.`);
  }, []);

  const columns = React.useMemo<LegacyColumnDef<OrderRecord>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={
              table.getIsSomePageRowsSelected() &&
              !table.getIsAllPageRowsSelected()
            }
            onCheckedChange={(checked) =>
              table.toggleAllPageRowsSelected(Boolean(checked))
            }
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(checked) => row.toggleSelected(Boolean(checked))}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "id",
        header: ({ column }) => (
          <SortableColumnButton
            label="Order"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => (
          <Link
            href={`/dashboard/pages/orders/${row.original.id}`}
            className="text-muted-foreground tabular-nums hover:text-primary hover:underline"
          >
            #{row.original.id}
          </Link>
        ),
      },
      {
        accessorKey: "product_name",
        header: ({ column }) => (
          <SortableColumnButton
            label="Product"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => (
          <div className="flex min-w-0 items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={row.original.image}
              width={40}
              height={40}
              alt={row.original.product_name}
              className="size-10 shrink-0 rounded-lg border object-cover"
            />
            <span className="max-w-60 truncate font-medium">
              {row.original.product_name}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "customer",
        header: "Customer",
        cell: ({ row }) => (
          <div className="min-w-0">
            <div className="truncate font-medium">
              {row.original.customer.name}
            </div>
            <div className="truncate text-xs text-muted-foreground">
              {row.original.customer.email}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "type",
        header: "Type",
        cell: ({ row }) => row.original.type,
      },
      {
        accessorKey: "price",
        header: ({ column }) => (
          <SortableColumnButton
            label="Price"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => (
          <span className="font-medium tabular-nums">
            {row.original.price.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </span>
        ),
      },
      {
        accessorKey: "date",
        header: ({ column }) => (
          <SortableColumnButton
            label="Date"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {format(parseISO(row.original.date), "MMM d, yyyy")}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: ({ column }) => (
          <SortableColumnButton
            label="Status"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => {
          const meta = ORDER_STATUSES.find(
            (s) => s.value === row.original.status
          );
          return (
            <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
              <span
                className={`size-1.5 rounded-full ${meta?.dot ?? "bg-muted-foreground"}`}
              />
              {meta?.label ?? row.original.status}
            </span>
          );
        },
      },
      {
        id: "actions",
        enableHiding: false,
        header: () => null,
        cell: ({ row }) => {
          const order = row.original;
          return (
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
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    render={<Link href={`/dashboard/pages/orders/${order.id}`} />}
                  >
                    Order details
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => toast.info(`Editing order #${order.id}.`)}
                  >
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => handleDeleteOne(order.id)}
                  >
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [handleDeleteOne]
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => String(row.id),
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 10,
      },
    },
    state: {
      sorting,
      columnVisibility,
      rowSelection,
    },
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = table.getPageCount();
  const startRow = filteredData.length === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, filteredData.length);

  const handleBulkDelete = () => {
    const ids = new Set(selectedRows.map((r) => r.original.id));
    setOrders((prev) => prev.filter((o) => !ids.has(o.id)));
    table.resetRowSelection();
    toast.success(`Deleted ${selectedCount} selected orders.`);
  };

  return (
    <Card>
      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <div className="flex min-h-14 items-center gap-2 border-b px-(--card-spacing) py-3">
          {selectedCount > 0 ? (
            <>
              <span className="px-1 text-sm font-medium">
                {selectedCount} selected
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  toast.success(`Exported ${selectedCount} orders.`)
                }
              >
                <Download />
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={handleBulkDelete}
              >
                <Trash2 />
                <span className="@max-md/card:sr-only">Delete</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="ms-auto"
                onClick={() => table.resetRowSelection()}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Tabs
                value={statusTab}
                onValueChange={(val) => {
                  if (val) {
                    setStatusTab(String(val));
                    table.setPageIndex(0);
                  }
                }}
                className="hidden md:block"
              >
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  {ORDER_STATUSES.map((s) => (
                    <TabsTrigger key={s.value} value={s.value}>
                      {s.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              <DataTableFilters
                fields={FILTER_FIELDS}
                rules={filterRules}
                onRulesChange={(next) => {
                  setFilterRules(next);
                  table.setPageIndex(0);
                }}
                className="flex-1 @max-md/card:flex-initial"
              />
            </>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="outline" />}
            >
              <Columns3 />
              <span className="hidden lg:inline">Columns</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                {table
                  .getAllColumns()
                  .filter((col) => col.getCanHide())
                  .map((col) => (
                    <DropdownMenuCheckboxItem
                      key={col.id}
                      checked={col.getIsVisible()}
                      onCheckedChange={(checked) =>
                        col.toggleVisibility(Boolean(checked))
                      }
                    >
                      {COLUMN_LABELS[col.id] ?? col.id}
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <Table className="[&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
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
                    <TableCell key={cell.id} className="py-3">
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
                  No orders match these filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex flex-col items-center justify-between gap-3 border-t px-(--card-spacing) py-3 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Rows per page
            <Select
              items={PAGE_SIZE_ITEMS}
              value={String(pageSize)}
              onValueChange={(val) => {
                if (val) table.setPageSize(Number(val));
              }}
            >
              <SelectTrigger size="sm" className="w-fit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {PAGE_SIZE_ITEMS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground tabular-nums">
              {startRow} - {endRow} of {filteredData.length}
            </span>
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
              {Array.from({ length: pageCount }, (_, i) => (
                <Button
                  key={i}
                  type="button"
                  variant={i === pageIndex ? "outline" : "ghost"}
                  size="icon-sm"
                  className="tabular-nums"
                  onClick={() => table.setPageIndex(i)}
                >
                  {i + 1}
                </Button>
              ))}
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
        </div>
      </CardContent>
    </Card>
  );
}
