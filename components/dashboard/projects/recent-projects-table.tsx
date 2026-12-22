"use client";

import * as React from "react";
import Link from "next/link";
import {
  flexRender,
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
  CircleDot,
  Ellipsis,
  Gauge,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  PM_RECENT_PROJECTS,
  type RecentProjectRecord,
  type RecentProjectStatus,
} from "@/data/projects";
import {
  DataTableFilters,
  matchesFilterRules,
  type ActiveFilterRule,
  type FilterFieldConfig,
} from "@/components/shared/data-table-filters";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  RecentProjectStatus,
  { label: string; dot: string }
> = {
  active: { label: "Active", dot: "bg-emerald-500" },
  pending: { label: "Pending", dot: "bg-amber-500" },
  completed: { label: "Completed", dot: "bg-blue-500" },
  cancel: { label: "Cancelled", dot: "bg-rose-500" },
};

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_META) as RecentProjectStatus[]).map((key) => ({
      value: key,
      label: STATUS_META[key].label,
      dot: STATUS_META[key].dot,
    })),
  },
  {
    id: "progress",
    label: "Progress",
    type: "number",
    icon: <Gauge />,
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export function RecentProjectsTable() {
  const [projects, setProjects] =
    React.useState<RecentProjectRecord[]>(PM_RECENT_PROJECTS);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);

  const filteredData = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((item) => {
      if (
        q &&
        ![item.name, item.client.name].some((v) =>
          v.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return matchesFilterRules(
        item,
        filterRules,
        (r, fieldId) => r[fieldId as keyof RecentProjectRecord]
      );
    });
  }, [projects, search, filterRules]);

  const columns = React.useMemo<LegacyColumnDef<RecentProjectRecord>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Project Name",
        cell: ({ row }) => (
          <div className="truncate font-medium">
            <Link href="/dashboard/project-detail" className="hover:underline">
              {row.original.name}
            </Link>
          </div>
        ),
      },
      {
        accessorKey: "client",
        size: 200,
        header: "Client Name",
        cell: ({ row }) => {
          const client = row.original.client;
          return (
            <div className="flex min-w-0 items-center gap-3">
              <Avatar className="size-8">
                <AvatarImage src={client.avatar} alt={client.name} />
                <AvatarFallback>{getInitials(client.name)}</AvatarFallback>
              </Avatar>
              <span className="truncate">{client.name}</span>
            </div>
          );
        },
      },
      {
        accessorKey: "date",
        size: 110,
        header: "Start Date",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground tabular-nums">
            {row.original.date}
          </span>
        ),
      },
      {
        accessorKey: "deadline",
        size: 110,
        header: "Deadline",
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground tabular-nums">
            {row.original.deadline}
          </span>
        ),
      },
      {
        accessorKey: "status",
        size: 120,
        header: "Status",
        cell: ({ row }) => {
          const meta = STATUS_META[row.original.status];
          return (
            <span className="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
              <span className={cn("size-1.5 rounded-full", meta.dot)} />
              {meta.label}
            </span>
          );
        },
      },
      {
        accessorKey: "progress",
        size: 160,
        header: "Progress",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Progress value={row.original.progress} trackClassName="h-1.5" />
            <span className="text-xs text-muted-foreground tabular-nums">
              {row.original.progress}%
            </span>
          </div>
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
                <Ellipsis />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    render={<Link href="/dashboard/project-detail" />}
                  >
                    View Project
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      toast.info(
                        `${row.original.name} · Lead: ${row.original.client.name}`
                      )
                    }
                  >
                    Members
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => {
                      setProjects((prev) =>
                        prev.filter((p) => p.id !== row.original.id)
                      );
                      toast.success(`Removed "${row.original.name}".`);
                    }}
                  >
                    Delete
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
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting },
    initialState: { pagination: { pageIndex: 0, pageSize: 6 } },
  });

  const { pageIndex, pageSize } = table.getState().pagination;
  const start = filteredData.length === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min((pageIndex + 1) * pageSize, filteredData.length);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Projects</CardTitle>
        <CardAction className="flex items-center gap-2 @max-md/card:w-full">
          <InputGroup className="h-8 w-56 shrink-0 @max-md/card:min-w-24 @max-md/card:flex-1 @max-md/card:basis-0">
            <InputGroupInput
              placeholder="Search project, client..."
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
            className="@max-md/card:flex-initial"
          />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[860px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="[&_tr]:border-t">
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
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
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
                  No results.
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
  );
}
