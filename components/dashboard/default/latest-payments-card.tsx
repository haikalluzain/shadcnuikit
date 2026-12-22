"use client";

import * as React from "react";
import Link from "next/link";
import { flexRender } from "@tanstack/react-table";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  MoreHorizontal,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  PAYMENTS_DATA,
  type PaymentRecord,
  type PaymentStatus,
} from "@/data/default-dashboard";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_DOT_CLASS: Record<PaymentStatus, string> = {
  success: "bg-emerald-500",
  processing: "bg-sky-500",
  failed: "bg-red-500",
};

const COLUMN_WIDTHS: Record<string, string | undefined> = {
  email: "220px",
  amount: "110px",
  status: "130px",
  actions: "56px",
};

export function LatestPaymentsCard() {
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [selectedPayment, setSelectedPayment] =
    React.useState<PaymentRecord | null>(null);

  const columns = React.useMemo<LegacyColumnDef<PaymentRecord>[]>(
    () => [
      {
        accessorKey: "customer",
        header: "Customer",
        cell: ({ row }) => (
          <div className="truncate font-medium">{row.original.customer}</div>
        ),
      },
      {
        accessorKey: "email",
        header: "Email",
        cell: ({ row }) => (
          <div className="truncate lowercase text-muted-foreground">
            {row.original.email}
          </div>
        ),
      },
      {
        accessorKey: "amount",
        header: () => <div>Amount</div>,
        cell: ({ row }) => (
          <div className="font-medium tabular-nums">
            ${row.original.amount.toFixed(2)}
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.original.status;
          return (
            <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium capitalize">
              <span
                className={cn("size-1.5 rounded-full", STATUS_DOT_CLASS[status])}
                aria-hidden="true"
              />
              {status}
            </span>
          );
        },
      },
      {
        id: "actions",
        header: () => null,
        cell: ({ row }) => {
          const payment = row.original;
          return (
            <div className="text-end">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Open menu"
                    />
                  }
                >
                  <MoreHorizontal />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                      onClick={() => {
                        void navigator.clipboard?.writeText(payment.id);
                        toast.success(`Copied payment ID ${payment.id}`);
                      }}
                    >
                      <Copy />
                      <span>Copy payment ID</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={() =>
                        toast.info(`${payment.customer} (${payment.email})`)
                      }
                    >
                      <User />
                      <span>View customer</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setSelectedPayment(payment)}
                    >
                      <Eye />
                      <span>View payment details</span>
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
    data: PAYMENTS_DATA,
    columns,
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: (row, _columnId, filterValue: string) => {
      const q = filterValue.trim().toLowerCase();
      if (!q) return true;
      return (
        row.original.customer.toLowerCase().includes(q) ||
        row.original.email.toLowerCase().includes(q) ||
        row.original.status.toLowerCase().includes(q) ||
        row.original.id.toLowerCase().includes(q)
      );
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 8,
      },
    },
  });

  const totalFiltered = table.getFilteredRowModel().rows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const startRow = totalFiltered === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, totalFiltered);

  return (
    <>
      <Card className="h-full min-w-0 lg:col-span-2">
        <CardHeader>
          <CardTitle id="latest-payments-heading">Latest Payments</CardTitle>
          <CardDescription className="col-start-1">
            See recent payments from your customers here.
          </CardDescription>
          <CardAction className="@max-2xl/card-header:col-span-full @max-2xl/card-header:col-start-1 @max-2xl/card-header:row-start-3 @max-2xl/card-header:mt-1 @max-2xl/card-header:w-full @max-2xl/card-header:justify-self-stretch">
            <div className="flex items-center gap-2">
              <Input
                placeholder="Filter payments..."
                value={globalFilter}
                onChange={(e) => {
                  setGlobalFilter(e.target.value);
                  table.setPageIndex(0);
                }}
                className="max-w-sm min-w-0 flex-1"
              />
              <Button
                variant="outline"
                className="shrink-0"
                render={<Link href="/dashboard/payment/transactions" />}
                nativeButton={false}
              >
                View all
                <ChevronRight />
              </Button>
            </div>
          </CardAction>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col p-0 [&_[data-slot=table-container]]:flex-1">
          <Table className="min-w-[640px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
            <TableHeader className="bg-muted/40 [&_th]:h-9 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground [&_tr]:border-t">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map((header) => {
                    const width = COLUMN_WIDTHS[header.column.id];
                    return (
                      <TableHead
                        key={header.id}
                        style={width ? { width } : undefined}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="px-2 py-3">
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
                    No payments match your filter.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between gap-2 border-t px-(--card-spacing) py-3">
            <p className="text-sm text-muted-foreground tabular-nums">
              {totalFiltered === 0
                ? "0 of 0 payments"
                : `${startRow} - ${endRow} of ${totalFiltered} payments`}
            </p>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                aria-label="Previous page"
              >
                <ChevronLeft />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                aria-label="Next page"
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(selectedPayment)}
        onOpenChange={(open) => {
          if (!open) setSelectedPayment(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Payment Details</DialogTitle>
            <DialogDescription>
              Transaction receipt for {selectedPayment?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedPayment && (
            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Customer</span>
                <span className="font-medium">{selectedPayment.customer}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Email</span>
                <span>{selectedPayment.email}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-medium tabular-nums">
                  ${selectedPayment.amount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Method</span>
                <span>{selectedPayment.method}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-muted-foreground">Date</span>
                <span>{selectedPayment.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="capitalize font-medium">
                  {selectedPayment.status}
                </span>
              </div>
            </div>
          )}
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </>
  );
}
