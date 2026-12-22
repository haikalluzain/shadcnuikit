"use client";

import * as React from "react";
import { format, parseISO } from "date-fns";
import {
  flexRender,
  type RowSelectionState,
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
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleDot,
  DollarSign,
  Download,
  MoreHorizontal,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { PaymentTransaction, TransactionStatus } from "@/data/payment";
import {
  DataTableFilters,
  matchesFilterRules,
  type ActiveFilterRule,
  type FilterFieldConfig,
} from "@/components/shared/data-table-filters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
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

const STATUS_META: Record<
  TransactionStatus,
  {
    label: string;
    dot: string;
    badge: "success" | "warning" | "destructive";
  }
> = {
  completed: { label: "Completed", dot: "bg-emerald-500", badge: "success" },
  pending: { label: "Pending", dot: "bg-amber-500", badge: "warning" },
  failed: { label: "Failed", dot: "bg-rose-500", badge: "destructive" },
};

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "search",
    label: "Search",
    type: "text",
    placeholder: "Description, bank...",
    icon: <Search />,
  },
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_META) as TransactionStatus[]).map((key) => ({
      value: key,
      label: STATUS_META[key].label,
      dot: STATUS_META[key].dot,
    })),
  },
  {
    id: "type",
    label: "Type",
    type: "select",
    icon: <ArrowLeftRight />,
    options: [
      { value: "payment", label: "Payment" },
      { value: "withdrawal", label: "Withdrawal" },
    ],
  },
  {
    id: "amount",
    label: "Amount",
    type: "number",
    icon: <DollarSign />,
  },
];

const PAGE_SIZE_ITEMS = [
  { value: "5", label: "5" },
  { value: "10", label: "10" },
  { value: "25", label: "25" },
];

function formatAmount(amount: number) {
  const formatted = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${amount < 0 ? "-" : "+"}${formatted} USD`;
}

function getTransactionFieldValue(item: PaymentTransaction, fieldId: string) {
  if (fieldId === "search") return item.description;
  return item[fieldId as keyof PaymentTransaction];
}

export function TransactionsTable({ data }: { data: PaymentTransaction[] }) {
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "date", desc: true },
  ]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>(
    {}
  );

  const filteredData = React.useMemo(
    () =>
      data.filter((item) =>
        matchesFilterRules(item, filterRules, getTransactionFieldValue)
      ),
    [data, filterRules]
  );

  const columns = React.useMemo<LegacyColumnDef<PaymentTransaction>[]>(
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
        accessorKey: "description",
        header: "Transaction",
        cell: ({ row }) => (
          <div className="truncate font-medium">{row.original.description}</div>
        ),
      },
      {
        accessorKey: "status",
        size: 120,
        header: "Status",
        cell: ({ row }) => {
          const meta = STATUS_META[row.original.status];
          return <Badge variant={meta.badge}>{meta.label}</Badge>;
        },
      },
      {
        accessorKey: "amount",
        size: 160,
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            className="-ms-2 h-auto px-2 py-1 font-medium text-muted-foreground hover:bg-transparent hover:text-foreground"
            onClick={() =>
              column.toggleSorting(column.getIsSorted() === "asc")
            }
          >
            Amount
            <ChevronsUpDown className="size-3!" />
          </Button>
        ),
        cell: ({ row }) => (
          <span
            className={cn(
              "font-medium tabular-nums",
              row.original.amount < 0 ? "text-red-500" : "text-green-600"
            )}
          >
            {formatAmount(row.original.amount)}
          </span>
        ),
      },
      {
        accessorKey: "date",
        size: 140,
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            className="-ms-2 h-auto px-2 py-1 font-medium text-muted-foreground hover:bg-transparent hover:text-foreground"
            onClick={() =>
              column.toggleSorting(column.getIsSorted() === "asc")
            }
          >
            Date
            <ChevronsUpDown className="size-3!" />
          </Button>
        ),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {format(parseISO(row.original.date), "MMM d, yyyy")}
          </span>
        ),
      },
      {
        id: "actions",
        enableHiding: false,
        size: 56,
        header: () => null,
        cell: ({ row }) => (
          <div className="text-end">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" />}
              >
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() =>
                      toast.info(
                        `${row.original.description} (${formatAmount(row.original.amount)})`
                      )
                    }
                  >
                    View details
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      void navigator.clipboard?.writeText(
                        String(row.original.id)
                      );
                      toast.success(
                        `Copied transaction ID #${row.original.id}`
                      );
                    }}
                  >
                    Copy transaction ID
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      toast.success("Receipt prepared for download.")
                    }
                  >
                    Download receipt
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() =>
                      toast.error("Issue report submitted for review.")
                    }
                  >
                    Report an issue
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ),
      },
    ],
    []
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => String(row.id),
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: {
      pagination: { pageIndex: 0, pageSize: 10 },
    },
    state: {
      sorting,
      rowSelection,
    },
  });

  const selectedCount = table.getFilteredSelectedRowModel().rows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = table.getPageCount();
  const rangeStart = filteredData.length === 0 ? 0 : pageIndex * pageSize + 1;
  const rangeEnd = Math.min((pageIndex + 1) * pageSize, filteredData.length);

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
                variant="outline"
                size="sm"
                onClick={() =>
                  toast.success(`Exported ${selectedCount} transaction(s).`)
                }
              >
                <Download />{" "}
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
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
        </div>

        <Table className="min-w-[700px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    style={{
                      width: header.getSize() !== 150 ? header.getSize() : undefined,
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
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No transactions match these filters.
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
              <SelectTrigger size="sm" className="w-fit" aria-label="Rows per page">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {PAGE_SIZE_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground tabular-nums">
              {rangeStart} - {rangeEnd} of {filteredData.length}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Previous page</span>
                <ChevronLeft />
              </Button>
              {Array.from({ length: pageCount }, (_, idx) => (
                <Button
                  key={idx}
                  variant={idx === pageIndex ? "outline" : "ghost"}
                  size="icon-sm"
                  className="tabular-nums"
                  onClick={() => table.setPageIndex(idx)}
                >
                  {idx + 1}
                </Button>
              ))}
              <Button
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
