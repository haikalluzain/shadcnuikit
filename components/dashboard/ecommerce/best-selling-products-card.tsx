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
  MoreHorizontal,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import {
  ECOMMERCE_BEST_SELLING_PRODUCTS,
  type BestSellingProductRecord,
} from "@/data/ecommerce";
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

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const MAX_SALES = Math.max(
  ...ECOMMERCE_BEST_SELLING_PRODUCTS.map((p) => p.sales)
);

function SortableHeader({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onClick}
      className="h-auto p-0! text-xs font-medium hover:bg-transparent!"
    >
      {label}
      <ArrowUpDown className="size-3" />
    </Button>
  );
}

export function EcommerceBestSellingProductsCard() {
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "revenue", desc: true },
  ]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );

  const columns = React.useMemo<LegacyColumnDef<BestSellingProductRecord>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Product",
        cell: ({ row }) => (
          <div className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="size-8 shrink-0 rounded-md border bg-muted object-cover"
              src={row.original.image}
              alt={row.original.name}
            />
            <div className="min-w-0">
              <p className="truncate font-medium">{row.original.name}</p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {currencyFormatter.format(row.original.price)}
              </p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "sales",
        size: 130,
        header: ({ column }) => (
          <SortableHeader
            label="Units sold"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => {
          const sales = row.original.sales;
          return (
            <div className="flex items-center gap-2">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-foreground"
                  style={{ width: `${(sales / MAX_SALES) * 100}%` }}
                />
              </div>
              <span className="w-6 text-right text-xs text-muted-foreground tabular-nums">
                {sales}
              </span>
            </div>
          );
        },
      },
      {
        id: "revenue",
        size: 110,
        accessorFn: (row) => row.price * row.sales,
        header: ({ column }) => (
          <div className="text-end">
            <SortableHeader
              label="Revenue"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            />
          </div>
        ),
        cell: ({ getValue }) => (
          <div className="text-end font-medium tabular-nums">
            {currencyFormatter.format(getValue<number>())}
          </div>
        ),
      },
      {
        id: "actions",
        enableHiding: false,
        size: 48,
        header: () => null,
        cell: ({ row }) => {
          const product = row.original;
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
                        void navigator.clipboard?.writeText(String(product.id));
                        toast.success(`Copied product ID ${product.id}`);
                      }}
                    >
                      Copy product ID
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      render={<Link href="/dashboard/pages/products/1" />}
                    >
                      View product
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      render={<Link href="/dashboard/pages/products/create" />}
                    >
                      Edit product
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
    data: ECOMMERCE_BEST_SELLING_PRODUCTS,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 8,
      },
    },
  });

  const { pageIndex, pageSize } = table.getState().pagination;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const startRow = filteredCount === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, filteredCount);

  return (
    <Card className="xl:col-span-5">
      <CardHeader>
        <CardTitle>Best Selling Products</CardTitle>
        <CardDescription>
          Top {ECOMMERCE_BEST_SELLING_PRODUCTS.length} products by revenue
        </CardDescription>
        <CardAction className="flex items-center gap-2 @max-md/card:w-full">
          <InputGroup className="h-8 w-56 @max-md/card:w-auto @max-md/card:flex-1">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Search products..."
              value={
                (table.getColumn("name")?.getFilterValue() as string) ?? ""
              }
              onChange={(e) =>
                table.getColumn("name")?.setFilterValue(e.target.value)
              }
            />
          </InputGroup>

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
                  onClick={() =>
                    toast.success("Exported Best Selling Products (Excel).")
                  }
                >
                  Excel
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() =>
                    toast.success("Exported Best Selling Products (PDF).")
                  }
                >
                  PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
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
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between gap-2 border-t px-(--card-spacing) py-3">
          <p className="text-xs text-muted-foreground tabular-nums">
            {startRow} - {endRow} of {filteredCount} products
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
