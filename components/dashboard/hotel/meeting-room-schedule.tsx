"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, isSameDay, subDays } from "date-fns";
import { flexRender, type RowSelectionState, type SortingState } from "@tanstack/react-table";
import {
  getCoreRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy";
import {
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  CircleDot,
  Clock,
  DoorOpen,
  Download,
  LayoutGrid,
  List,
  MoreHorizontal,
  MoreVertical,
  Phone,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { cn } from "@/lib/utils";
import {
  DEFAULT_BOOKING_ANCHOR_DATE,
  DEFAULT_BOOKING_ANCHOR_ISO,
  INITIAL_MEETING_BOOKINGS,
  MEETING_ROOMS,
  MEETING_TIME_SLOTS,
  type MeetingBookingStatus,
  type MeetingRoomBooking,
} from "@/data/hotel";
import {
  DataTableFilters,
  matchesFilterRules,
  type ActiveFilterRule,
  type FilterFieldConfig,
} from "@/components/shared/data-table-filters";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
  MeetingBookingStatus,
  {
    label: string;
    variant: "info" | "destructive" | "warning" | "success";
    dot: string;
  }
> = {
  finished: { label: "Finished", variant: "info", dot: "bg-blue-500" },
  cancelled: {
    label: "Cancelled",
    variant: "destructive",
    dot: "bg-rose-500",
  },
  pending: { label: "Pending", variant: "warning", dot: "bg-amber-500" },
  approved: { label: "Approved", variant: "success", dot: "bg-emerald-500" },
};

const ROOM_ITEMS = MEETING_ROOMS.map((label, idx) => ({
  value: String(idx + 1),
  label,
}));

const TIME_SLOT_ITEMS = MEETING_TIME_SLOTS.map((slot) => ({
  value: slot,
  label: slot,
}));

const HOUR_OPTIONS = Array.from({ length: 24 }, (_, idx) => {
  const hour12 = idx === 0 ? 12 : idx > 12 ? idx - 12 : idx;
  const suffix = idx >= 12 ? "PM" : "AM";
  const label = `${String(hour12).padStart(2, "0")}:00 ${suffix}`;
  return { value: label, label };
});

const STATUS_SELECT_ITEMS = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "finished", label: "Finished" },
  { value: "cancelled", label: "Cancelled" },
];

const bookingFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(50, { message: "Name must be less than 50 characters." }),
  room: z.string().min(1, { message: "Please select a room." }),
  date: z.string().min(1, { message: "Please select a date." }),
  timeSlot: z.string().min(1, { message: "Please select a time slot." }),
  startTime: z.string().min(1, { message: "Please select a start time." }),
  endTime: z.string().min(1, { message: "Please select an end time." }),
  phone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits." })
    .max(15, { message: "Phone number must be less than 15 digits." }),
  status: z.enum(["pending", "approved", "finished", "cancelled"]),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const FILTER_FIELDS: FilterFieldConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    icon: <CircleDot />,
    options: (Object.keys(STATUS_META) as MeetingBookingStatus[]).map(
      (key) => ({
        value: key,
        label: STATUS_META[key].label,
        dot: STATUS_META[key].dot,
      })
    ),
  },
  {
    id: "room",
    label: "Room",
    type: "select",
    icon: <DoorOpen />,
    options: ROOM_ITEMS,
  },
];

function getGridCardTone(status: MeetingBookingStatus) {
  switch (status) {
    case "finished":
    case "pending":
      return "bg-yellow-50 dark:bg-yellow-950 border-l-4 border-l-yellow-400 dark:border-l-yellow-700";
    case "cancelled":
      return "bg-orange-50 dark:bg-orange-950 border-l-4 border-l-orange-400 dark:border-l-orange-700";
    case "approved":
      return "bg-blue-50 dark:bg-blue-950 border-l-4 border-l-blue-400 dark:border-l-blue-700";
  }
}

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

function BookingDrawer({
  open,
  onOpenChange,
  presetRoom,
  presetTimeSlot,
  presetDate,
  editingBooking,
  onSaveBooking,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  presetRoom?: string;
  presetTimeSlot?: string;
  presetDate: string;
  editingBooking: MeetingRoomBooking | null;
  onSaveBooking: (values: BookingFormValues, editId?: string) => void;
}) {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      room: presetRoom ?? "1",
      date: presetDate,
      timeSlot: presetTimeSlot ?? "09:00 AM",
      startTime: "09:00 AM",
      endTime: "10:00 AM",
      phone: "0812 3290 0992",
      status: "approved",
    },
  });

  React.useEffect(() => {
    if (open) {
      if (editingBooking) {
        form.reset({
          name: editingBooking.name,
          room: String(editingBooking.room),
          date: editingBooking.date,
          timeSlot: editingBooking.timeSlot,
          startTime: editingBooking.startTime,
          endTime: editingBooking.endTime,
          phone: editingBooking.phone,
          status: editingBooking.status,
        });
      } else {
        form.reset({
          name: "",
          room: presetRoom ?? "1",
          date: presetDate,
          timeSlot: presetTimeSlot ?? "09:00 AM",
          startTime: "09:00 AM",
          endTime: "10:00 AM",
          phone: "0812 3290 0992",
          status: "approved",
        });
      }
    }
  }, [open, editingBooking, presetRoom, presetTimeSlot, presetDate, form]);

  const handleSubmit = (values: BookingFormValues) => {
    onSaveBooking(values, editingBooking?.id);
    onOpenChange(false);
  };

  return (
    <Drawer swipeDirection="right" open={open} onOpenChange={onOpenChange}>
      <DrawerTrigger render={<Button />}>
        <Plus />
        <span className="hidden md:inline">Booking Room</span>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>
            {editingBooking ? "Edit Booking" : "New Booking"}
          </DrawerTitle>
          <DrawerDescription>
            {editingBooking
              ? "Update details for this room booking."
              : "Fill out the form to create a new room booking."}
          </DrawerDescription>
        </DrawerHeader>
        <div className="overflow-y-auto px-4 pt-3 pb-4">
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <Controller
              control={form.control}
              name="name"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="booking-name">Name</FieldLabel>
                  <Input
                    id="booking-name"
                    placeholder="Enter name"
                    {...field}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="date"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Date</FieldLabel>
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          className={cn(
                            "w-full justify-between pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        />
                      }
                    >
                      {field.value ? (
                        format(new Date(`${field.value}T00:00:00`), "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ms-auto size-4 opacity-50" />
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={
                          field.value
                            ? new Date(`${field.value}T00:00:00`)
                            : undefined
                        }
                        onSelect={(d) =>
                          field.onChange(d ? format(d, "yyyy-MM-dd") : "")
                        }
                        className="p-3"
                      />
                    </PopoverContent>
                  </Popover>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="room"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Room</FieldLabel>
                  <Select
                    items={ROOM_ITEMS}
                    value={field.value}
                    onValueChange={(v) => {
                      if (v) field.onChange(v);
                    }}
                  >
                    <SelectTrigger className="w-full" aria-label="Select a room">
                      <SelectValue placeholder="Select a room" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {ROOM_ITEMS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="timeSlot"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Time Slot</FieldLabel>
                  <Select
                    items={TIME_SLOT_ITEMS}
                    value={field.value}
                    onValueChange={(v) => {
                      if (v) field.onChange(v);
                    }}
                  >
                    <SelectTrigger
                      className="w-full"
                      aria-label="Select time slot"
                    >
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {TIME_SLOT_ITEMS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <Controller
                control={form.control}
                name="startTime"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Start Time</FieldLabel>
                    <Select
                      items={HOUR_OPTIONS}
                      value={field.value}
                      onValueChange={(v) => {
                        if (v) field.onChange(v);
                      }}
                    >
                      <SelectTrigger className="w-full" aria-label="Start time">
                        <SelectValue placeholder="Start" />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {HOUR_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="endTime"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>End Time</FieldLabel>
                    <Select
                      items={HOUR_OPTIONS}
                      value={field.value}
                      onValueChange={(v) => {
                        if (v) field.onChange(v);
                      }}
                    >
                      <SelectTrigger className="w-full" aria-label="End time">
                        <SelectValue placeholder="End" />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {HOUR_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {fieldState.error && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>

            <Controller
              control={form.control}
              name="phone"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="booking-phone">Phone</FieldLabel>
                  <Input
                    id="booking-phone"
                    placeholder="0812 3290 0992"
                    {...field}
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="status"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Status</FieldLabel>
                  <Select
                    items={STATUS_SELECT_ITEMS}
                    value={field.value}
                    onValueChange={(v) => {
                      if (v) field.onChange(v);
                    }}
                  >
                    <SelectTrigger
                      className="w-full"
                      aria-label="Select status"
                    >
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {STATUS_SELECT_ITEMS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Save
              </Button>
            </div>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function MeetingRoomSchedule() {
  const [bookings, setBookings] = React.useState<MeetingRoomBooking[]>(
    INITIAL_MEETING_BOOKINGS
  );
  const [deleteTarget, setDeleteTarget] =
    React.useState<MeetingRoomBooking | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [editingBooking, setEditingBooking] =
    React.useState<MeetingRoomBooking | null>(null);
  const [presetRoom, setPresetRoom] = React.useState<string | undefined>();
  const [presetTimeSlot, setPresetTimeSlot] = React.useState<
    string | undefined
  >();
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [selectedDate, setSelectedDate] = React.useState<Date>(
    DEFAULT_BOOKING_ANCHOR_DATE
  );
  const [search, setSearch] = React.useState("");
  const [filterRules, setFilterRules] = React.useState<ActiveFilterRule[]>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>(
    {}
  );

  const selectedDateIso = format(selectedDate, "yyyy-MM-dd");
  const isAnchorDay = isSameDay(selectedDate, DEFAULT_BOOKING_ANCHOR_DATE);

  const dayBookings = React.useMemo(
    () => bookings.filter((b) => b.date === selectedDateIso),
    [bookings, selectedDateIso]
  );

  const filteredListBookings = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return dayBookings.filter((b) => {
      if (
        q &&
        ![b.id, b.name, b.phone].some((v) => v.toLowerCase().includes(q))
      ) {
        return false;
      }
      return matchesFilterRules(b, filterRules, (item, fieldId) =>
        String(item[fieldId as keyof MeetingRoomBooking])
      );
    });
  }, [dayBookings, search, filterRules]);

  const handleOpenAddForCell = (roomNum: number, timeSlot: string) => {
    setEditingBooking(null);
    setPresetRoom(String(roomNum));
    setPresetTimeSlot(timeSlot);
    setDrawerOpen(true);
  };

  const handleDrawerOpenChange = (next: boolean) => {
    setDrawerOpen(next);
    if (!next) {
      setEditingBooking(null);
      setPresetRoom(undefined);
      setPresetTimeSlot(undefined);
    }
  };

  const handleSaveBooking = (values: BookingFormValues, editId?: string) => {
    if (editId) {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === editId
            ? {
                ...b,
                name: values.name,
                room: Number(values.room),
                date: values.date,
                timeSlot: values.timeSlot,
                startTime: values.startTime,
                endTime: values.endTime,
                phone: values.phone,
                status: values.status,
              }
            : b
        )
      );
      toast.success("Booking updated", {
        description: `Updated booking for ${values.name}.`,
      });
      return;
    }

    const nextNum = 1928316 + bookings.length;
    const created: MeetingRoomBooking = {
      id: `ID${nextNum}`,
      name: values.name,
      room: Number(values.room),
      date: values.date || DEFAULT_BOOKING_ANCHOR_ISO,
      timeSlot: values.timeSlot,
      startTime: values.startTime,
      endTime: values.endTime,
      phone: values.phone,
      status: values.status,
    };
    setBookings((prev) => [...prev, created]);
    toast.success("Booking created", {
      description: `Booking for ${values.name} has been successfully added.`,
    });
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setBookings((prev) => prev.filter((b) => b.id !== deleteTarget.id));
    toast.success("Booking deleted successfully");
    setDeleteTarget(null);
  };

  const columns = React.useMemo<LegacyColumnDef<MeetingRoomBooking>[]>(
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
        size: 110,
        header: ({ column }) => (
          <SortableHeader column={column}>ID</SortableHeader>
        ),
        cell: ({ row }) => (
          <span className="font-medium tabular-nums">{row.original.id}</span>
        ),
      },
      {
        accessorKey: "name",
        header: ({ column }) => (
          <SortableHeader column={column}>Name</SortableHeader>
        ),
        cell: ({ row }) => (
          <div className="truncate font-medium">{row.original.name}</div>
        ),
      },
      {
        accessorKey: "room",
        size: 100,
        header: "Room",
        cell: ({ row }) => `Room ${row.original.room}`,
      },
      {
        id: "time",
        size: 190,
        header: "Time",
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5 whitespace-nowrap text-muted-foreground">
            <Clock className="size-3.5" />
            {row.original.startTime} - {row.original.endTime}
          </div>
        ),
      },
      {
        accessorKey: "phone",
        size: 170,
        header: "Phone",
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5 whitespace-nowrap text-muted-foreground tabular-nums">
            <Phone className="size-3.5" />
            {row.original.phone}
          </div>
        ),
      },
      {
        accessorKey: "status",
        size: 120,
        header: "Status",
        cell: ({ row }) => {
          const meta = STATUS_META[row.original.status];
          return <Badge variant={meta.variant}>{meta.label}</Badge>;
        },
      },
      {
        id: "actions",
        size: 56,
        header: () => null,
        cell: ({ row }) => (
          <div className="text-end">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" />}
              >
                <span className="sr-only">Open menu</span>
                <MoreVertical />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() => {
                      setEditingBooking(row.original);
                      setDrawerOpen(true);
                    }}
                  >
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => setDeleteTarget(row.original)}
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
    data: filteredListBookings,
    columns,
    getRowId: (row) => row.id,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    state: { sorting, rowSelection },
  });

  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedCount = selectedRows.length;

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-end justify-between lg:items-center">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <h1 className="me-6 text-xl font-bold tracking-tight lg:text-2xl">
              Bookings
            </h1>
            <div className="flex gap-2">
              <div className="flex items-center rounded-lg border">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-e-none border-e"
                  onClick={() => setSelectedDate(subDays(selectedDate, 1))}
                >
                  <span className="sr-only">Previous day</span>
                  <ChevronLeft />
                </Button>
                <div className="px-3 text-center text-sm lg:min-w-[140px]">
                  {format(selectedDate, "EEE, MMM d")}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-s-none border-s"
                  onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                >
                  <span className="sr-only">Next day</span>
                  <ChevronRight />
                </Button>
              </div>

              {!isAnchorDay && (
                <Button
                  variant="outline"
                  className="hidden md:flex"
                  onClick={() => setSelectedDate(DEFAULT_BOOKING_ANCHOR_DATE)}
                >
                  Today
                </Button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              data-slot="button-group"
              className="flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 [&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none"
            >
              <Button
                variant="outline"
                size="icon"
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={cn(viewMode === "grid" && "bg-muted")}
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={cn(viewMode === "list" && "bg-muted")}
                onClick={() => setViewMode("list")}
              >
                <List />
              </Button>
            </div>

            <BookingDrawer
              open={drawerOpen}
              onOpenChange={handleDrawerOpenChange}
              presetRoom={presetRoom}
              presetTimeSlot={presetTimeSlot}
              presetDate={selectedDateIso}
              editingBooking={editingBooking}
              onSaveBooking={handleSaveBooking}
            />
          </div>
        </div>

        {viewMode === "grid" && (
          <div className="overflow-hidden rounded-lg border">
            <div className="flex">
              <div className="z-10 w-[100px] shrink-0 border-r">
                <div className="flex h-[57px] items-center border-b p-4 text-sm text-muted-foreground">
                  Time
                </div>
                {MEETING_TIME_SLOTS.map((slot) => (
                  <div
                    key={slot}
                    className="flex h-[120px] items-start justify-center border-b p-4 text-sm text-muted-foreground last:border-b-0"
                  >
                    {slot}
                  </div>
                ))}
              </div>

              <div className="flex-1 overflow-x-auto">
                <div className="inline-flex min-w-full">
                  {MEETING_ROOMS.map((roomLabel, roomIdx) => (
                    <div
                      key={roomLabel}
                      className="w-[200px] shrink-0 border-r last:border-r-0"
                    >
                      <div className="flex h-[57px] items-center justify-center border-b p-4 text-center text-sm text-muted-foreground">
                        {roomLabel}
                      </div>

                      {MEETING_TIME_SLOTS.map((slot) => {
                        const cellBookings = dayBookings.filter(
                          (b) => b.timeSlot === slot && b.room === roomIdx + 1
                        );
                        const isEmpty = cellBookings.length === 0;

                        return (
                          <div
                            key={`${roomLabel}-${slot}`}
                            className={cn(
                              "group relative h-[120px] border-b p-2 last:border-b-0",
                              isEmpty && "hover:bg-muted/50"
                            )}
                          >
                            {isEmpty && (
                              <div className="flex h-full items-center justify-center opacity-0 group-hover:opacity-100">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    handleOpenAddForCell(roomIdx + 1, slot)
                                  }
                                >
                                  <Plus />
                                  Add
                                </Button>
                              </div>
                            )}

                            {cellBookings.map((booking, idx) => (
                              <div
                                key={`${booking.id}-${idx}`}
                                className={cn(
                                  "relative rounded-lg p-3 shadow-xs",
                                  getGridCardTone(booking.status)
                                )}
                              >
                                <div className="px-1">
                                  <div className="mb-1 flex items-start justify-between">
                                    <span className="text-xs font-medium text-foreground">
                                      {booking.id}
                                    </span>
                                    <DropdownMenu>
                                      <DropdownMenuTrigger
                                        render={
                                          <Button
                                            variant="ghost"
                                            size="icon-sm"
                                            className="absolute end-1 top-1"
                                          />
                                        }
                                      >
                                        <span className="sr-only">
                                          Booking actions
                                        </span>
                                        <MoreHorizontal />
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                        <DropdownMenuGroup>
                                          <DropdownMenuItem
                                            onClick={() => {
                                              setEditingBooking(booking);
                                              setDrawerOpen(true);
                                            }}
                                          >
                                            Edit
                                          </DropdownMenuItem>
                                          <DropdownMenuItem
                                            variant="destructive"
                                            onClick={() =>
                                              setDeleteTarget(booking)
                                            }
                                          >
                                            Delete
                                          </DropdownMenuItem>
                                        </DropdownMenuGroup>
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  </div>
                                  <div className="mb-1 text-xs">
                                    <strong>{booking.name}</strong>
                                  </div>
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="size-2.5" />
                                    <span>
                                      {booking.startTime} - {booking.endTime}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === "list" && (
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
                        toast.success(`Exported ${selectedCount} booking(s).`)
                      }
                    >
                      <Download />{" "}
                      <span className="@max-md/card:sr-only">Export</span>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        const ids = new Set(selectedRows.map((r) => r.id));
                        setBookings((prev) =>
                          prev.filter((b) => !ids.has(b.id))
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
                        placeholder="Search name, ID, phone..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                      <InputGroupAddon>
                        <Search />
                      </InputGroupAddon>
                    </InputGroup>
                    <DataTableFilters
                      fields={FILTER_FIELDS}
                      rules={filterRules}
                      onRulesChange={setFilterRules}
                      className="flex-1 @max-md/card:flex-initial"
                    />
                  </>
                )}
              </div>

              <Table className="min-w-[900px] table-fixed [&_td:first-child]:ps-(--card-spacing) [&_td:last-child]:pe-(--card-spacing) [&_th:first-child]:ps-(--card-spacing) [&_th:last-child]:pe-(--card-spacing)">
                <TableHeader>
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
                        No bookings found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Booking</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the booking for{" "}
              <strong>{deleteTarget?.name}</strong>? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleDeleteConfirm}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
