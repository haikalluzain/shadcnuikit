"use client";

import * as React from "react";
import { flexRender, type RowSelectionState, type SortingState } from "@tanstack/react-table";
import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy";
import {
  BedDouble,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  CircleDot,
  Download,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  HOTEL_BOOKING_LIST,
  type HotelBookingRecord,
  type HotelBookingRowStatus,
  type HotelRoomType,
} from "@/data/hotel";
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
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

const ROOM_TYPE_DOTS: Record<HotelRoomType, string> = {
  Deluxe: "bg-violet-500",
  Standard: "bg-emerald-500",
  Suite: "bg-sky-500",
};

const STATUS_DOTS: Record<HotelBookingRowStatus, string> = {
  "Checked-In": "bg-emerald-500",
  Pending: "bg-amber-500",
};

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "roomType",
    label: "Room Type",
    type: "select",
    icon: <BedDouble />,
    options: (Object.keys(ROOM_TYPE_DOTS) as HotelRoomType[]).map((key) => ({
      value: key,
      label: key,
      dot: ROOM_TYPE_DOTS[key],
    })),
  },
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_DOTS) as HotelBookingRowStatus[]).map(
      (key) => ({
        value: key,
        label: key,
        dot: STATUS_DOTS[key],
      })
    ),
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

export function BookingListCard() {
  const [rows, setRows] =
    React.useState<HotelBookingRecord[]>(HOTEL_BOOKING_LIST);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>(
    {}
  );

  const filteredData = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((item) => {
      if (
        q &&
        ![item.guestName, item.bookingId, item.roomNumber].some((v) =>
          v.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return matchesFilterRules(
        item,
        filterRules,
        (r, fieldId) => r[fieldId as keyof HotelBookingRecord]
      );
    });
  }, [rows, search, filterRules]);

  const columns = React.useMemo<LegacyColumnDef<HotelBookingRecord>[]>(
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
        accessorKey: "bookingId",
        size: 130,
        header: ({ column }) => (
          <SortableHeader column={column}>Booking ID</SortableHeader>
        ),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground tabular-nums">
            {row.original.bookingId}
          </span>
        ),
      },
      {
        accessorKey: "guestName",
        header: ({ column }) => (
          <SortableHeader column={column}>Guest Name</SortableHeader>
        ),
        cell: ({ row }) => (
          <div className="truncate font-medium">{row.original.guestName}</div>
        ),
      },
      {
        accessorKey: "roomType",
        size: 130,
        header: ({ column }) => (
          <SortableHeader column={column}>Room Type</SortableHeader>
        ),
        cell: ({ row }) => {
          const roomType = row.original.roomType;
          return (
            <Badge variant="outline">
              <span
                className={cn("size-1.5 rounded-full", ROOM_TYPE_DOTS[roomType])}
              />
              {roomType}
            </Badge>
          );
        },
      },
      {
        accessorKey: "roomNumber",
        size: 130,
        header: ({ column }) => (
          <SortableHeader column={column}>Room Number</SortableHeader>
        ),
        cell: ({ row }) => <span>{row.original.roomNumber}</span>,
      },
      {
        accessorKey: "duration",
        size: 110,
        header: ({ column }) => (
          <SortableHeader column={column}>Duration</SortableHeader>
        ),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {row.original.duration}
          </span>
        ),
      },
      {
        id: "checkInOut",
        accessorFn: (row) => row.checkIn,
        size: 240,
        header: ({ column }) => (
          <SortableHeader column={column}>Check-In & Check-Out</SortableHeader>
        ),
        cell: ({ row }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {row.original.checkIn} - {row.original.checkOut}
          </span>
        ),
      },
      {
        accessorKey: "status",
        size: 130,
        header: ({ column }) => (
          <div className="flex justify-end">
            <SortableHeader column={column}>Status</SortableHeader>
          </div>
        ),
        cell: ({ row }) => {
          const status = row.original.status;
          return (
            <div className="flex justify-end">
              <span className="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap">
                <span
                  className={cn("size-1.5 rounded-full", STATUS_DOTS[status])}
                />
                {status}
              </span>
            </div>
          );
        },
      },
    ],
    []
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    getRowId: (row) => row.bookingId,
    state: { sorting, rowSelection },
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Booking List</CardTitle>
        <CardDescription>{rows.length} bookings this month</CardDescription>
        <CardAction className="flex items-center gap-2 @max-md/card:w-full">
          {selectedCount > 0 ? (
            <>
              <span className="px-1 text-sm font-medium">
                {selectedCount} selected
              </span>
              <Button
                variant="outline"
                onClick={() =>
                  toast.success(`Exported ${selectedCount} booking(s).`)
                }
              >
                <Download />{" "}
                <span className="@max-md/card:sr-only">Export</span>
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  const selectedIds = new Set(selectedRows.map((r) => r.id));
                  setRows((prev) =>
                    prev.filter((r) => !selectedIds.has(r.bookingId))
                  );
                  table.resetRowSelection();
                  toast.success(`Deleted ${selectedCount} booking(s).`);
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
                  placeholder="Search guest, ID, room..."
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
            </>
          )}
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col p-0 [&_[data-slot=table-container]]:flex-1">
        <Table className="min-w-[1050px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
          <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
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
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between border-t px-(--card-spacing) py-3">
          <p className="text-xs text-muted-foreground tabular-nums">
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {Math.max(1, table.getPageCount())}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">First page</span>
              <ChevronsLeft />
            </Button>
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
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Last page</span>
              <ChevronsRight />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
