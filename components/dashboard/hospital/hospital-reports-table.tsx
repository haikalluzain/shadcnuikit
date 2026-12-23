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
import { format, parseISO } from "date-fns";
import {
  Banknote,
  Building2,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleDot,
  DollarSign,
  Download,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  HOSPITAL_REPORTS,
  type HospitalReportRecord,
  type HospitalReportStatus,
} from "@/data/hospital";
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

const STATUS_META: Record<
  HospitalReportStatus,
  { variant: "success" | "warning" | "destructive"; dot: string }
> = {
  Paid: { variant: "success", dot: "bg-emerald-500" },
  Pending: { variant: "warning", dot: "bg-amber-500" },
  Overdue: { variant: "destructive", dot: "bg-rose-500" },
};

const DEPARTMENTS = Array.from(
  new Set(HOSPITAL_REPORTS.map((r) => r.department))
);

const PAYMENT_METHODS = Array.from(
  new Set(HOSPITAL_REPORTS.map((r) => r.paymentMethod))
);

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_META) as HospitalReportStatus[]).map(
      (key) => ({
        value: key,
        label: key,
        dot: STATUS_META[key].dot,
      })
    ),
  },
  {
    id: "department",
    label: "Department",
    type: "select",
    icon: <Building2 />,
    options: DEPARTMENTS.map((dept) => ({
      value: dept,
      label: dept,
    })),
  },
  {
    id: "paymentMethod",
    label: "Payment Method",
    type: "select",
    icon: <Banknote />,
    options: PAYMENT_METHODS.map((method) => ({
      value: method,
      label: method,
    })),
  },
  {
    id: "amount",
    label: "Amount",
    type: "number",
    icon: <DollarSign />,
  },
];

function SortableHeader({
  column,
  children,
}: {
  column: {
    toggleSorting: (desc?: boolean) => void;
    getIsSorted: () => false | "asc" | "desc";
  };
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="-ms-2 h-auto px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-transparent hover:text-foreground"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {children}
      <ChevronsUpDown className="size-3!" />
    </Button>
  );
}

export function HospitalReportsTable() {
  const [rows, setRows] =
    React.useState<HospitalReportRecord[]>(HOSPITAL_REPORTS);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const filteredData = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((item) => {
      if (
        q &&
        ![item.department, item.paymentMethod, item.status].some((v) =>
          v.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return matchesFilterRules(
        item,
        filterRules,
        (r, fieldId) => r[fieldId as keyof HospitalReportRecord]
      );
    });
  }, [rows, search, filterRules]);

  const columns = React.useMemo<LegacyColumnDef<HospitalReportRecord>[]>(
    () => [
      {
        id: "select",
        size: 40,
        enableSorting: false,
        enableHiding: false,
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
      },
      {
        accessorKey: "date",
        size: 140,
        header: ({ column }) => (
          <SortableHeader column={column}>Date</SortableHeader>
        ),
        cell: ({ row }) => (
          <span className="text-muted-foreground whitespace-nowrap">
            {format(parseISO(row.getValue("date")), "MMM d, yyyy")}
          </span>
        ),
      },
      {
        accessorKey: "department",
        header: "Department",
        cell: ({ row }) => (
          <div className="truncate font-medium">
            {row.getValue("department")}
          </div>
        ),
      },
      {
        accessorKey: "amount",
        size: 120,
        header: ({ column }) => (
          <SortableHeader column={column}>Amount</SortableHeader>
        ),
        cell: ({ row }) => {
          const amount = Number(row.getValue("amount"));
          const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(amount);
          return <div className="font-medium tabular-nums">{formatted}</div>;
        },
      },
      {
        accessorKey: "paymentMethod",
        size: 160,
        header: "Payment Method",
        cell: ({ row }) => (
          <span className="text-muted-foreground">
            {row.getValue("paymentMethod")}
          </span>
        ),
      },
      {
        accessorKey: "status",
        size: 110,
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("status") as HospitalReportStatus;
          return <Badge variant={STATUS_META[status].variant}>{status}</Badge>;
        },
      },
    ],
    []
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      rowSelection,
    },
  });

  const selectedCount = table.getFilteredSelectedRowModel().rows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const startRow = filteredData.length === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, filteredData.length);

  const handleBulkExport = () => {
    const selectedRows = table
      .getFilteredSelectedRowModel()
      .rows.map((r) => r.original);
    const header = "Date,Department,Amount,Payment Method,Status\n";
    const body = selectedRows
      .map(
        (r) =>
          `${r.date},"${r.department}",${r.amount},"${r.paymentMethod}",${r.status}`
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hospital-reports.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${selectedRows.length} report(s).`);
  };

  const handleBulkDelete = () => {
    const selectedIds = new Set(
      table.getFilteredSelectedRowModel().rows.map((r) => r.original.id)
    );
    setRows((prev) => prev.filter((item) => !selectedIds.has(item.id)));
    table.resetRowSelection();
    toast.success(`Deleted ${selectedIds.size} report(s).`);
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
                size="sm"
                onClick={handleBulkExport}
              >
                <Download />{" "}
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleBulkDelete}
              >
                <Trash2 />{" "}
                <span className="@max-md/card:sr-only">Delete</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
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
                  placeholder="Search reports..."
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

        <Table className="min-w-[720px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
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
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex items-center justify-end gap-2 border-t px-(--card-spacing) py-3">
          <div className="text-muted-foreground flex-1 text-sm tabular-nums">
            {startRow} - {endRow} of {filteredData.length} reports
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
