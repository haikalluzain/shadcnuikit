"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { flexRender, type RowSelectionState } from "@tanstack/react-table";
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
  CircleDot,
  Download,
  Gauge,
  MoreHorizontal,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { POPULAR_COURSES, type PopularCourseRow } from "@/data/academy";
import {
  DataTableFilters,
  matchesFilterRules,
  type ActiveFilterRule,
  type FilterFieldConfig,
} from "@/components/shared/data-table-filters";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const COLUMN_WIDTHS: Record<string, string> = {
  select: "40px",
  name: "32%",
  category: "20%",
  score: "11%",
  progress: "19%",
  actions: "12%",
};

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "category",
    label: "Category",
    type: "select",
    icon: <CircleDot />,
    options: [
      { value: "Web Development", label: "Web Development", dot: "bg-sky-500" },
      { value: "Backend", label: "Backend", dot: "bg-emerald-500" },
      { value: "Design", label: "Design", dot: "bg-violet-500" },
    ],
  },
  {
    id: "score",
    label: "Score",
    type: "number",
    placeholder: "Min score...",
    icon: <Star />,
  },
  {
    id: "progress",
    label: "Progress",
    type: "number",
    placeholder: "Progress %...",
    icon: <Gauge />,
  },
];

export function CoursesListTable() {
  const router = useRouter();
  const [courses, setCourses] = React.useState<PopularCourseRow[]>(POPULAR_COURSES);
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const filteredData = React.useMemo(() => {
    const needle = search.trim().toLowerCase();
    return courses.filter((course) => {
      if (needle) {
        const match = [course.name, course.category].some((val) =>
          val.toLowerCase().includes(needle)
        );
        if (!match) return false;
      }
      return matchesFilterRules(
        course,
        filterRules,
        (row, fieldId) => row[fieldId as keyof PopularCourseRow]
      );
    });
  }, [courses, search, filterRules]);

  const columns = React.useMemo<LegacyColumnDef<PopularCourseRow>[]>(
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
      },
      {
        accessorKey: "name",
        header: "Course name",
        cell: ({ row }) => (
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted p-1.5">
              <img
                className="size-full object-contain"
                src={row.original.image}
                alt={row.original.name}
              />
            </div>
            <div className="truncate font-medium">{row.original.name}</div>
          </div>
        ),
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <span className="text-muted-foreground">
            {row.original.category}
          </span>
        ),
      },
      {
        accessorKey: "score",
        header: "Score",
        cell: ({ row }) => (
          <div className="flex items-center gap-1 tabular-nums">
            <Star className="size-4 fill-yellow-500 text-yellow-500" />
            {row.original.score}
          </div>
        ),
      },
      {
        accessorKey: "progress",
        header: "Progress",
        cell: ({ row }) => {
          const pct = row.original.progress;
          if (pct === 0) {
            return (
              <span className="text-xs text-muted-foreground">Not started</span>
            );
          }
          return (
            <div className="flex items-center gap-2">
              <Progress
                trackClassName="h-1.5 bg-muted"
                className="w-full max-w-40"
                value={pct}
              />
              <span className="text-xs text-muted-foreground tabular-nums">
                {pct}%
              </span>
            </div>
          );
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => (
          <div className="text-end whitespace-nowrap">
            {row.original.started ? (
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/dashboard/apps/courses/course-detail" />}
              >
                Continue <ChevronRight />
              </Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon-sm">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() =>
                      router.push("/dashboard/apps/courses/course-detail")
                    }
                  >
                    Start course
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      toast.success(`Added ${row.original.name} to wishlist.`)
                    }
                  >
                    Add to wishlist
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      router.push("/dashboard/apps/courses/course-detail")
                    }
                  >
                    View details
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        ),
      },
    ],
    [router]
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => String(row.id),
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { rowSelection },
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Popular Courses</CardTitle>
        <CardAction className="flex items-center gap-2 @max-md/card:w-full">
          {selectedCount > 0 ? (
            <>
              <span className="px-1 text-sm font-medium">
                {selectedCount} selected
              </span>
              <Button
                variant="outline"
                onClick={() =>
                  toast.success(`Exported ${selectedCount} course(s).`)
                }
              >
                <Download />{" "}
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  const ids = new Set(selectedRows.map((r) => Number(r.id)));
                  setCourses((prev) => prev.filter((c) => !ids.has(c.id)));
                  table.resetRowSelection();
                  toast.success(`Removed ${selectedCount} course(s).`);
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
              <InputGroup className="h-8 w-56 shrink-0 @max-md/card:min-w-24 @max-md/card:flex-1 @max-md/card:basis-0">
                <InputGroupInput
                  placeholder="Search courses"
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
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[700px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    style={{ width: COLUMN_WIDTHS[header.column.id] }}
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

        <div className="flex items-center justify-end gap-2 border-t px-(--card-spacing) py-3">
          <div className="flex-1 text-sm text-muted-foreground">
            {filteredData.length} courses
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
  );
}
