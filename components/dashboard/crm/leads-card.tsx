"use client";

import * as React from "react";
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
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleDot,
  DollarSign,
  Download,
  Megaphone,
  MoreHorizontal,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  CRM_LEADS,
  type CrmLeadRecord,
  type LeadStatus,
} from "@/data/crm";
import {
  DataTableFilters,
  matchesFilterRules,
  type ActiveFilterRule,
  type FilterFieldConfig,
} from "@/components/shared/data-table-filters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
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

const STATUS_DOTS: Record<LeadStatus, string> = {
  success: "bg-emerald-500",
  processing: "bg-sky-500",
  pending: "bg-amber-500",
  failed: "bg-red-500",
};

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: [
      { value: "success", label: "Success", dot: "bg-emerald-500" },
      { value: "processing", label: "Processing", dot: "bg-blue-500" },
      { value: "pending", label: "Pending", dot: "bg-amber-500" },
      { value: "failed", label: "Failed", dot: "bg-rose-500" },
    ],
  },
  {
    id: "source",
    label: "Source",
    type: "select",
    icon: <Megaphone />,
    options: [
      { value: "Website", label: "Website" },
      { value: "Referral", label: "Referral" },
      { value: "LinkedIn", label: "LinkedIn" },
      { value: "Ads", label: "Ads" },
    ],
  },
  {
    id: "amount",
    label: "Amount",
    type: "number",
    icon: <DollarSign />,
  },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function CrmLeadsCard() {
  const [leads, setLeads] = React.useState<CrmLeadRecord[]>(CRM_LEADS);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const filteredLeads = React.useMemo(
    () =>
      leads.filter((item) => {
        const needle = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !needle ||
          [item.name, item.email, item.company].some((field) =>
            field.toLowerCase().includes(needle)
          );
        const matchesRules = matchesFilterRules(
          item,
          filterRules,
          (record, fieldId) => record[fieldId as keyof CrmLeadRecord]
        );
        return matchesSearch && matchesRules;
      }),
    [leads, searchQuery, filterRules]
  );

  const columns = React.useMemo<LegacyColumnDef<CrmLeadRecord>[]>(
    () => [
      {
        id: "select",
        enableSorting: false,
        enableHiding: false,
        size: 40,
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
      },
      {
        accessorKey: "name",
        header: ({ column }) => (
          <Button
            type="button"
            variant="ghost"
            className="p-0!"
            onClick={() =>
              column.toggleSorting(column.getIsSorted() === "asc")
            }
          >
            Lead
            <ChevronsUpDown className="size-3!" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="min-w-0">
            <div className="truncate font-medium">{row.original.name}</div>
            <div className="truncate text-xs lowercase text-muted-foreground">
              {row.original.email}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "company",
        size: 160,
        header: "Company",
        cell: ({ row }) => (
          <div className="truncate text-muted-foreground">
            {row.original.company}
          </div>
        ),
      },
      {
        accessorKey: "source",
        size: 110,
        header: "Source",
        cell: ({ row }) => (
          <Badge variant="outline">{row.original.source}</Badge>
        ),
      },
      {
        accessorKey: "status",
        size: 120,
        header: "Status",
        cell: ({ row }) => (
          <span className="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs font-medium capitalize">
            <span
              className={cn(
                "size-1.5 rounded-full",
                STATUS_DOTS[row.original.status]
              )}
            />
            {row.original.status}
          </span>
        ),
      },
      {
        accessorKey: "amount",
        size: 100,
        header: () => <div className="text-right">Amount</div>,
        cell: ({ row }) => (
          <div className="text-right font-medium tabular-nums">
            {currencyFormatter.format(row.original.amount)}
          </div>
        ),
      },
      {
        accessorKey: "createdAt",
        size: 120,
        header: "Date",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {row.original.createdAt}
          </span>
        ),
      },
      {
        id: "actions",
        enableHiding: false,
        size: 56,
        header: () => null,
        cell: ({ row }) => {
          const lead = row.original;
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
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                      onClick={() => {
                        void navigator.clipboard?.writeText(lead.id);
                        toast.success(`Copied lead ID ${lead.id}`);
                      }}
                    >
                      Copy lead ID
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={() =>
                        toast.info(`${lead.name} · ${lead.company}`)
                      }
                    >
                      View customer
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() =>
                        toast.info(
                          `${lead.name}: ${currencyFormatter.format(lead.amount)} (${lead.status})`
                        )
                      }
                    >
                      View lead details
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
    data: filteredLeads,
    columns,
    getRowId: (row) => row.id,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
      rowSelection,
    },
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const totalCount = filteredLeads.length;
  const startRow = totalCount === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, totalCount);

  return (
    <Card className="h-full min-w-0">
      <CardHeader>
        <CardTitle>Leads</CardTitle>
        <CardAction className="flex items-center gap-2 @max-md/card:w-full">
          {selectedCount > 0 ? (
            <>
              <span className="px-1 text-sm font-medium">
                {selectedCount} selected
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  toast.success(`Exported ${selectedCount} selected leads.`)
                }
              >
                <Download />{" "}
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => {
                  const selectedIds = new Set(
                    selectedRows.map((row) => row.original.id)
                  );
                  setLeads((prev) =>
                    prev.filter((item) => !selectedIds.has(item.id))
                  );
                  table.resetRowSelection();
                  toast.success(`Removed ${selectedCount} lead(s).`);
                }}
              >
                <Trash2 />{" "}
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
              <InputGroup className="h-8 w-56 shrink-0 @max-md/card:min-w-24 @max-md/card:flex-1 @max-md/card:basis-0">
                <InputGroupInput
                  placeholder="Filter leads..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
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
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[880px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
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
            {startRow} - {endRow} of {totalCount} leads
          </div>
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
