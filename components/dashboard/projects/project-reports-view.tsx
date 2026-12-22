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
  Gauge,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  PM_REPORT_PROJECTS,
  type ProjectReportRecord,
  type ReportProjectStatus,
} from "@/data/projects";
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
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_META: Record<
  ReportProjectStatus,
  { label: string; dot: string }
> = {
  active: { label: "Active", dot: "bg-emerald-500" },
  completed: { label: "Completed", dot: "bg-blue-500" },
  "on-hold": { label: "On hold", dot: "bg-amber-500" },
  cancelled: { label: "Cancelled", dot: "bg-rose-500" },
};

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_META) as ReportProjectStatus[]).map((key) => ({
      value: key,
      label: STATUS_META[key].label,
      dot: STATUS_META[key].dot,
    })),
  },
  {
    id: "budget",
    label: "Budget",
    type: "number",
    icon: <DollarSign />,
  },
  {
    id: "progress",
    label: "Progress",
    type: "number",
    icon: <Gauge />,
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

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function ReportsSummaryCard({ data }: { data: ProjectReportRecord[] }) {
  const active = data.filter((p) => p.status === "active");
  const totalBudget = data.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = data.reduce((sum, p) => sum + p.spent, 0);
  const avgProgress = Math.round(
    active.reduce((sum, p) => sum + p.progress, 0) /
      Math.max(active.length, 1)
  );

  const cells = [
    {
      label: "Projects",
      value: String(data.length),
      hint: `${active.length} active`,
    },
    {
      label: "Completed",
      value: String(data.filter((p) => p.status === "completed").length),
      hint: `${data.filter((p) => p.status === "on-hold").length} on hold`,
    },
    {
      label: "Total budget",
      value: totalBudget.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }),
      hint: `${Math.round((totalSpent / Math.max(totalBudget, 1)) * 100)}% spent`,
    },
    {
      label: "Avg. progress",
      value: `${avgProgress}%`,
      hint: "across active projects",
    },
  ];

  return (
    <Card className="py-0">
      <CardContent className="grid p-0 sm:grid-cols-2 lg:grid-cols-4">
        {cells.map((cell, idx) => (
          <div
            key={cell.label}
            className={cn(
              "space-y-1 p-(--card-spacing)",
              idx > 0 && "border-t sm:border-t-0",
              idx >= 2 && "sm:border-t lg:border-t-0",
              idx % 2 === 1 && "sm:border-s",
              idx === 2 && "lg:border-s"
            )}
          >
            <p className="text-xs text-muted-foreground">{cell.label}</p>
            <p className="font-display text-2xl tabular-nums">{cell.value}</p>
            <p className="text-xs text-muted-foreground">{cell.hint}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function ProjectReportsView() {
  const [projects, setProjects] =
    React.useState<ProjectReportRecord[]>(PM_REPORT_PROJECTS);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>(
    {}
  );

  const filteredData = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((item) => {
      if (
        q &&
        ![item.id, item.name, item.client, item.manager].some((v) =>
          v.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return matchesFilterRules(
        item,
        filterRules,
        (r, fieldId) => r[fieldId as keyof ProjectReportRecord]
      );
    });
  }, [projects, search, filterRules]);

  const columns = React.useMemo<LegacyColumnDef<ProjectReportRecord>[]>(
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
        accessorKey: "id",
        size: 100,
        header: "ID",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground tabular-nums">
            {row.original.id}
          </span>
        ),
      },
      {
        accessorKey: "name",
        header: ({ column }) => (
          <SortableHeader column={column}>Project Name</SortableHeader>
        ),
        cell: ({ row }) => (
          <div className="truncate font-medium">{row.original.name}</div>
        ),
      },
      {
        accessorKey: "client",
        size: 150,
        header: "Client",
        cell: ({ row }) => (
          <div className="truncate text-muted-foreground">
            {row.original.client}
          </div>
        ),
      },
      {
        accessorKey: "status",
        size: 120,
        header: "Status",
        cell: ({ row }) => {
          const meta = STATUS_META[row.original.status];
          return (
            <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
              <span className={cn("size-1.5 rounded-full", meta.dot)} />
              {meta.label}
            </span>
          );
        },
      },
      {
        accessorKey: "startDate",
        size: 120,
        header: "Start Date",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {format(parseISO(row.original.startDate), "MMM d, yyyy")}
          </span>
        ),
      },
      {
        accessorKey: "endDate",
        size: 120,
        header: "End Date",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {format(parseISO(row.original.endDate), "MMM d, yyyy")}
          </span>
        ),
      },
      {
        accessorKey: "budget",
        size: 120,
        header: ({ column }) => (
          <SortableHeader column={column}>Budget</SortableHeader>
        ),
        cell: ({ row }) => (
          <div className="font-medium tabular-nums">
            {currencyFormatter.format(row.original.budget)}
          </div>
        ),
      },
      {
        accessorKey: "progress",
        size: 150,
        header: ({ column }) => (
          <SortableHeader column={column}>Progress</SortableHeader>
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Progress trackClassName="h-1.5" value={row.original.progress} />
            <span className="text-xs text-muted-foreground tabular-nums">
              {row.original.progress}%
            </span>
          </div>
        ),
      },
    ],
    []
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => row.id,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting, rowSelection },
    initialState: { pagination: { pageIndex: 0, pageSize: 15 } },
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const start = filteredData.length === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min((pageIndex + 1) * pageSize, filteredData.length);

  return (
    <div className="space-y-4">
      <ReportsSummaryCard data={projects} />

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
                    toast.success(`Exported ${selectedCount} project report(s).`)
                  }
                >
                  <Download />{" "}
                  <span className="@max-md/card:sr-only">Export</span>
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    const ids = new Set(selectedRows.map((r) => r.id));
                    setProjects((prev) => prev.filter((p) => !ids.has(p.id)));
                    table.resetRowSelection();
                    toast.success(`Deleted ${selectedCount} project(s).`);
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
                    placeholder="Search projects..."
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

          <Table className="min-w-[1000px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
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
                    No projects match these filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <div className="flex items-center justify-end gap-2 border-t px-(--card-spacing) py-3">
            <div className="flex-1 text-sm text-muted-foreground tabular-nums">
              {start} - {end} of {filteredData.length} projects
            </div>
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
        </CardContent>
      </Card>
    </div>
  );
}
