"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  DollarSign,
  Download,
  MoreHorizontal,
  Plus,
  Ruler,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import type { PropertyRowStatus, RealEstateProperty } from "@/data/real-estate";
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
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Progress } from "@/components/ui/progress";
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

const STATUS_DOTS: Record<PropertyRowStatus, string> = {
  "On rent": "bg-emerald-500",
  "On sell": "bg-blue-500",
  Renovation: "bg-amber-500",
  "On Construction": "bg-slate-400",
};

const STATUS_LABELS: Record<PropertyRowStatus, string> = {
  "On rent": "For rent",
  "On sell": "For sale",
  Renovation: "Renovation",
  "On Construction": "Under construction",
};

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_DOTS) as PropertyRowStatus[]).map((key) => ({
      value: key,
      label: STATUS_LABELS[key],
      dot: STATUS_DOTS[key],
    })),
  },
  {
    id: "priceMin",
    label: "Price",
    type: "number",
    placeholder: "Min price...",
    icon: <DollarSign />,
  },
  {
    id: "sqft",
    label: "Sqft",
    type: "number",
    placeholder: "Sqft...",
    icon: <Ruler />,
  },
];

const PAGE_SIZE_OPTIONS = [
  { value: "10", label: "10" },
  { value: "20", label: "20" },
  { value: "50", label: "50" },
];

export function PropertyTable({
  items: initialItems,
}: {
  items: RealEstateProperty[];
}) {
  const router = useRouter();
  const [items, setItems] = React.useState<RealEstateProperty[]>(initialItems);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const filteredData = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (q) {
        const hit =
          item.name.toLowerCase().includes(q) ||
          item.listingCode.toLowerCase().includes(q) ||
          item.address.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return matchesFilterRules(
        item,
        filterRules,
        (row, fieldId) => row[fieldId as keyof RealEstateProperty]
      );
    });
  }, [items, search, filterRules]);

  const columns = React.useMemo<LegacyColumnDef<RealEstateProperty>[]>(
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
              table.toggleAllPageRowsSelected(!!checked)
            }
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(checked) => row.toggleSelected(!!checked)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
        size: 40,
      },
      {
        accessorKey: "name",
        header: "Property name",
        cell: ({ row }) => (
          <Link
            href="/dashboard/real-estate/detail"
            className="flex min-w-0 items-center gap-3 hover:opacity-85"
          >
            <img
              src={row.original.thumbnailImage}
              alt={row.original.name}
              className="aspect-video w-[100px] shrink-0 rounded-md object-cover"
            />
            <div className="min-w-0">
              <div className="truncate font-medium">{row.original.name}</div>
              <div className="text-xs text-muted-foreground">
                {row.original.listingCode}
              </div>
            </div>
          </Link>
        ),
      },
      {
        accessorKey: "status",
        size: 150,
        header: ({ column }) => (
          <button
            type="button"
            className="flex items-center gap-1"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Status
            <ChevronDown className="h-4 w-4" />
          </button>
        ),
        cell: ({ row }) => {
          const status = row.original.status;
          return (
            <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
              <span
                className={`size-1.5 rounded-full ${STATUS_DOTS[status] ?? "bg-muted-foreground"}`}
              />
              {STATUS_LABELS[status] ?? status}
            </span>
          );
        },
      },
      {
        accessorKey: "priceMin",
        size: 190,
        header: ({ column }) => (
          <button
            type="button"
            className="flex items-center gap-1"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Price
            <ChevronDown className="h-4 w-4" />
          </button>
        ),
        cell: ({ row }) => (
          <span>
            ${row.original.priceMin.toLocaleString("en-US")} – $
            {row.original.priceMax.toLocaleString("en-US")}
          </span>
        ),
      },
      {
        accessorKey: "sqft",
        size: 100,
        header: ({ column }) => (
          <button
            type="button"
            className="flex items-center gap-1"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Sqft
            <ChevronDown className="h-4 w-4" />
          </button>
        ),
        cell: ({ row }) => (
          <span>{row.original.sqft.toLocaleString("en-US")}</span>
        ),
      },
      {
        accessorKey: "complain",
        size: 170,
        header: "Complaints",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Progress
              value={row.original.complain}
              trackClassName="h-1.5 bg-muted"
              className="w-20"
            />
            <span className="text-muted-foreground text-xs">
              {row.original.complain}%
            </span>
          </div>
        ),
      },
      {
        id: "actions",
        size: 56,
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Row actions" />
              }
            >
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => router.push("/dashboard/real-estate/detail")}
              >
                View details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  toast.info(`Editing ${row.original.name}...`)
                }
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  setItems((prev) =>
                    prev.filter((p) => p.id !== row.original.id)
                  );
                  toast.success(`Deleted ${row.original.name}.`);
                }}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [router]
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => String(row.id),
    state: { sorting, rowSelection },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;
  const totalCount = filteredData.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const start = totalCount === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min((pageIndex + 1) * pageSize, totalCount);
  const pageCount = table.getPageCount();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-semibold tracking-tight">Properties</h1>
        <Button
          onClick={() =>
            toast.info("New property listing drawer coming soon.")
          }
        >
          <Plus />
          Add property
        </Button>
      </div>

      <Card>
        <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
          <div className="flex min-h-14 items-center gap-2 border-b px-(--card-spacing) py-3">
            {selectedCount > 0 ? (
              <>
                <span className="px-1 text-sm font-medium">
                  {selectedCount} selected
                </span>
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.success(`Exported ${selectedCount} property record(s).`)
                  }
                >
                  <Download />{" "}
                  <span className="@max-md/card:sr-only">Export</span>
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    const selectedIds = new Set(
                      selectedRows.map((r) => Number(r.id))
                    );
                    setItems((prev) =>
                      prev.filter((item) => !selectedIds.has(item.id))
                    );
                    table.resetRowSelection();
                    toast.success(`Removed ${selectedCount} property listing(s).`);
                  }}
                >
                  <Trash2 />{" "}
                  <span className="@max-md/card:sr-only">Delete</span>
                </Button>
                <Button
                  variant="outline"
                  className="ms-auto"
                  onClick={() => table.resetRowSelection()}
                >
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <InputGroup className="w-full max-w-56 shrink-0 @max-md/card:min-w-24 @max-md/card:flex-1 @max-md/card:basis-0">
                  <InputGroupInput
                    placeholder="Search ID, property"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      table.setPageIndex(0);
                    }}
                  />
                  <InputGroupAddon>
                    <Search />
                  </InputGroupAddon>
                </InputGroup>
                <DataTableFilters
                  fields={FILTER_FIELDS}
                  rules={filterRules}
                  onRulesChange={(next) => {
                    setFilterRules(next);
                    table.setPageIndex(0);
                  }}
                  className="min-w-0 flex-1 @max-md/card:flex-initial"
                />
              </>
            )}
          </div>

          <Table className="min-w-[900px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
            <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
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
                    className="h-24 text-center"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <div className="flex flex-col gap-4 border-t px-(--card-spacing) py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>
                Results: {start} - {end} of {totalCount}
                {selectedCount > 0 && ` · ${selectedCount} selected`}
              </span>
              <Select
                value={String(pageSize)}
                items={PAGE_SIZE_OPTIONS}
                onValueChange={(value) => {
                  if (value) table.setPageSize(Number(value));
                }}
              >
                <SelectTrigger className="w-[70px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="start" alignItemWithTrigger={false}>
                  <SelectGroup>
                    {PAGE_SIZE_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: Math.min(pageCount, 5) }, (_, idx) => (
                <Button
                  key={idx}
                  variant={pageIndex === idx ? "default" : "outline"}
                  size="icon"
                  onClick={() => table.setPageIndex(idx)}
                >
                  {idx + 1}
                </Button>
              ))}
              {pageCount > 5 && (
                <>
                  <span className="px-2 text-muted-foreground">...</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => table.setPageIndex(pageCount - 1)}
                  >
                    {pageCount}
                  </Button>
                </>
              )}
              <Button
                variant="outline"
                size="icon"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
