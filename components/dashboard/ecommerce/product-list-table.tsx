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
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Box,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Columns3,
  DollarSign,
  Download,
  MoreHorizontal,
  Search,
  Star,
  Tag,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  PRODUCTS_DATA,
  type ProductRecord,
  type ProductStatus,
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

const STATUS_OPTIONS: { value: ProductStatus; label: string; dot: string }[] = [
  { value: "active", label: "Active", dot: "bg-emerald-500" },
  { value: "out-of-stock", label: "Out of stock", dot: "bg-amber-500" },
  { value: "closed-for-sale", label: "Closed for sale", dot: "bg-rose-500" },
];

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "search",
    label: "Search",
    type: "text",
    placeholder: "Name, SKU, description...",
    icon: <Search />,
  },
  {
    id: "status",
    label: "Status",
    type: "select",
    options: STATUS_OPTIONS,
    icon: <CircleDot />,
  },
  {
    id: "category",
    label: "Category",
    type: "select",
    options: [
      "Accessories",
      "Electronics",
      "Hoodies",
      "Pants",
      "Sports",
      "T-Shirts",
    ].map((c) => ({ value: c, label: c })),
    icon: <Tag />,
  },
  { id: "price", label: "Price", type: "number", icon: <DollarSign /> },
  { id: "stock", label: "Stock", type: "number", icon: <Box /> },
  { id: "rating", label: "Rating", type: "number", icon: <Star /> },
];

const COLUMN_LABELS: Record<string, string> = {
  name: "Product",
  category: "Category",
  price: "Price",
  stock: "Stock",
  rating: "Rating",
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

export function ProductListTable() {
  const [products, setProducts] = React.useState<ProductRecord[]>(PRODUCTS_DATA);
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<Record<string, boolean>>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const filteredData = React.useMemo(
    () =>
      products.filter((item) =>
        matchesFilterRules(item, filterRules, (p, fieldId) =>
          fieldId === "search"
            ? `${p.name} ${p.sku} ${p.description}`
            : p[fieldId as keyof ProductRecord]
        )
      ),
    [products, filterRules]
  );

  const handleDeleteOne = React.useCallback((id: number, name: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success(`Deleted "${name}".`);
  }, []);

  const columns = React.useMemo<LegacyColumnDef<ProductRecord>[]>(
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
        accessorKey: "name",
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
              alt={row.original.name}
              className="size-9 shrink-0 rounded-md border object-cover"
            />
            <div className="min-w-0">
              <Link
                href={`/dashboard/pages/products/${row.original.id}`}
                className="block max-w-60 truncate text-sm font-medium hover:underline"
              >
                {row.original.name}
              </Link>
              <div className="text-xs text-muted-foreground">
                {row.original.sku}
              </div>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "category",
        header: ({ column }) => (
          <SortableColumnButton
            label="Category"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {row.original.category}
          </span>
        ),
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
        accessorKey: "stock",
        header: ({ column }) => (
          <SortableColumnButton
            label="Stock"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => {
          const stock = row.original.stock;
          if (stock === 0) {
            return <span className="text-muted-foreground">0</span>;
          }
          if (stock <= 5) {
            return (
              <span className="tabular-nums">
                {stock}{" "}
                <span className="text-xs text-amber-600 dark:text-amber-400">
                  Low
                </span>
              </span>
            );
          }
          return <span className="tabular-nums">{stock}</span>;
        },
      },
      {
        accessorKey: "rating",
        header: ({ column }) => (
          <SortableColumnButton
            label="Rating"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => (
          <span className="flex items-center gap-1.5 tabular-nums">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {row.original.rating.toFixed(1)}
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
          const meta = STATUS_OPTIONS.find(
            (opt) => opt.value === row.original.status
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
          const item = row.original;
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
                    render={<Link href={`/dashboard/pages/products/${item.id}`} />}
                  >
                    View details
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    render={<Link href="/dashboard/pages/products/create" />}
                  >
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => handleDeleteOne(item.id, item.name)}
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
    const selectedIds = new Set(selectedRows.map((r) => r.original.id));
    setProducts((prev) => prev.filter((p) => !selectedIds.has(p.id)));
    table.resetRowSelection();
    toast.success(`Deleted ${selectedCount} selected products.`);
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
                  toast.success(`Exported ${selectedCount} products.`)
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
            <DataTableFilters
              fields={FILTER_FIELDS}
              rules={filterRules}
              onRulesChange={(next) => {
                setFilterRules(next);
                table.setPageIndex(0);
              }}
              className="flex-1 @max-md/card:flex-initial"
            />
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
                  No products match these filters.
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
