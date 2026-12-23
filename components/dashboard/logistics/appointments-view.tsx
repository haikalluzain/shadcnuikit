"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, parseISO, startOfWeek } from "date-fns";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CalendarClock,
  CalendarIcon,
  CalendarPlus,
  CalendarX2,
  CircleCheck,
  LogIn,
  MoreHorizontal,
  UserX,
  X,
} from "lucide-react";
import type { DayButton } from "react-day-picker";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  NOW,
  appointmentStatusMeta,
  appointmentsSeed,
  carriers,
  places,
  shipmentById,
  shipments,
  slotTimes,
  warehouses,
  type AppointmentStatus,
  type DockAppointment,
} from "@/data/logistics";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, CalendarDayButton } from "@/components/ui/calendar";
import {
  Card,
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
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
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
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppointmentStatusLabel } from "@/components/dashboard/logistics/logistics-primitives";

const TODAY_YMD = format(NOW, "yyyy-MM-dd");
const NOW_HM = format(NOW, "HH:mm");
const WEEK_START = format(startOfWeek(NOW, { weekStartsOn: 1 }), "yyyy-MM-dd");
const WEEK_END = format(addDays(parseISO(WEEK_START), 6), "yyyy-MM-dd");
const DOCKS = ["D1", "D2", "D3", "D4"];
const STATUS_ORDER = Object.keys(appointmentStatusMeta) as AppointmentStatus[];

const placeName = (id: string) => places[id]?.name ?? id;
const isActiveAppt = (a: DockAppointment) => a.status !== "cancelled";
const isUpcomingAppt = (a: DockAppointment) =>
  (a.status === "scheduled" || a.status === "checked-in") &&
  a.date >= TODAY_YMD;
const isThisWeekAppt = (a: DockAppointment) =>
  a.date >= WEEK_START && a.date <= WEEK_END;
const isPastSlot = (dateYmd: string, timeHm: string) =>
  dateYmd < TODAY_YMD || (dateYmd === TODAY_YMD && timeHm < NOW_HM);
const isSlotTaken = (
  appointments: DockAppointment[],
  facility: string,
  dateYmd: string,
  timeHm: string,
  excludeId?: string
) =>
  appointments.some(
    (a) =>
      a.id !== excludeId &&
      isActiveAppt(a) &&
      a.facility === facility &&
      a.date === dateYmd &&
      a.time === timeHm
  );

const getAvailableSlots = (
  appointments: DockAppointment[],
  facility: string,
  dateYmd: string,
  excludeId?: string
) =>
  slotTimes.filter(
    (t) => !isPastSlot(dateYmd, t) && !isSlotTaken(appointments, facility, dateYmd, t, excludeId)
  );

const isMorning = (timeHm: string) => timeHm < "12:00";

const FACILITY_ITEMS = warehouses.map((w) => ({
  value: w.id,
  label: w.name,
}));

const FACILITY_FILTER_ITEMS = [
  { value: "all", label: "All facilities" },
  ...FACILITY_ITEMS,
];

const TYPE_ITEMS = [
  { value: "Pickup", label: "Pickup" },
  { value: "Delivery", label: "Delivery" },
];

const CARRIER_ITEMS = carriers.map((c) => ({ value: c, label: c }));

const appointmentSchema = z.object({
  shipmentId: z.string().min(1, { message: "Select a shipment." }),
  facility: z.string().min(1, { message: "Select a facility." }),
  type: z.enum(["Pickup", "Delivery"]),
  carrier: z.string().min(1, { message: "Select a carrier." }),
  date: z
    .string()
    .min(1, { message: "Pick a date." })
    .refine((d) => d >= TODAY_YMD, { message: "Pick today or a later date." }),
  time: z.string().min(1, { message: "Select a time slot." }),
  dock: z.string().min(1, { message: "Select a dock." }),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

type DialogModeState =
  | {
      mode: "create";
      prefill?: Partial<AppointmentFormValues>;
    }
  | {
      mode: "reschedule";
      appointment: DockAppointment;
    };

function AppointmentFormBody({
  state,
  appointments,
  defaultDate,
  onCancel,
  onSubmit,
}: {
  state: DialogModeState;
  appointments: DockAppointment[];
  defaultDate: string;
  onCancel: () => void;
  onSubmit: (values: AppointmentFormValues, state: DialogModeState) => void;
}) {
  const existing = state.mode === "reschedule" ? state.appointment : undefined;
  const excludeId = existing?.id;

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: existing
      ? {
          shipmentId: existing.shipmentId,
          facility: existing.facility,
          type: existing.type,
          carrier: existing.carrier,
          date: existing.date >= TODAY_YMD ? existing.date : TODAY_YMD,
          time: "",
          dock: existing.dock,
        }
      : {
          shipmentId: "",
          facility: "redhook",
          type: "Delivery",
          carrier: "",
          date: defaultDate >= TODAY_YMD ? defaultDate : TODAY_YMD,
          time: "",
          dock: "D1",
          ...(state.mode === "create" ? state.prefill : undefined),
        },
  });

  const watchedFacility = useWatch({ control: form.control, name: "facility" });
  const watchedDate = useWatch({ control: form.control, name: "date" });

  const freeSlots =
    watchedFacility && watchedDate
      ? getAvailableSlots(appointments, watchedFacility, watchedDate, excludeId)
      : [];
  const morningSlots = freeSlots.filter(isMorning);
  const afternoonSlots = freeSlots.filter((t) => !isMorning(t));

  const selectableShipments = shipments.filter(
    (s) =>
      (s.status !== "delivered" && s.status !== "returned") ||
      s.id === existing?.shipmentId
  );
  const shipmentItems = selectableShipments.map((s) => ({
    value: s.id,
    label: `${s.id} · ${s.client}`,
  }));

  const dockList =
    existing && !DOCKS.includes(existing.dock)
      ? [...DOCKS, existing.dock]
      : DOCKS;
  const dockItems = dockList.map((d) => ({ value: d, label: d }));
  const timeItems = freeSlots.map((t) => ({ value: t, label: t }));

  const resetTimeIfTaken = (nextFacility: string, nextDate: string) => {
    const current = form.getValues("time");
    if (
      current &&
      !getAvailableSlots(appointments, nextFacility, nextDate, excludeId).includes(
        current
      )
    ) {
      form.setValue("time", "");
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit((values) => {
        if (
          isSlotTaken(
            appointments,
            values.facility,
            values.date,
            values.time,
            excludeId
          )
        ) {
          form.setError("time", {
            message: "This slot was just booked. Pick another time.",
          });
          return;
        }
        onSubmit(values, state);
      })}
      className="space-y-4"
    >
      <Controller
        control={form.control}
        name="shipmentId"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="appt-shipment">Shipment</FieldLabel>
            <Select
              items={shipmentItems}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger
                id="appt-shipment"
                className="w-full"
                aria-invalid={fieldState.invalid}
              >
                <SelectValue placeholder="Select a shipment" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {selectableShipments.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      <span className="tabular-nums">{s.id}</span>
                      <span className="text-muted-foreground">{s.client}</span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Controller
          control={form.control}
          name="facility"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="appt-facility">Facility</FieldLabel>
              <Select
                items={FACILITY_ITEMS}
                value={field.value}
                onValueChange={(val) => {
                  const next = val ?? "";
                  field.onChange(next);
                  resetTimeIfTaken(next, form.getValues("date"));
                }}
              >
                <SelectTrigger
                  id="appt-facility"
                  className="w-full"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Select a facility" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {FACILITY_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="type"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="appt-type">Type</FieldLabel>
              <Select
                items={TYPE_ITEMS}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="appt-type"
                  className="w-full"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {TYPE_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      </div>

      <Controller
        control={form.control}
        name="carrier"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="appt-carrier">Carrier</FieldLabel>
            <Select
              items={CARRIER_ITEMS}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger
                id="appt-carrier"
                className="w-full"
                aria-invalid={fieldState.invalid}
              >
                <SelectValue placeholder="Select a carrier" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {CARRIER_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />

      <div className="grid gap-4 sm:grid-cols-3">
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
                        "w-full justify-start font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    />
                  }
                >
                  <CalendarIcon className="text-muted-foreground" />
                  {field.value
                    ? format(parseISO(field.value), "MMM d, yyyy")
                    : "Pick a date"}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    required
                    today={NOW}
                    defaultMonth={field.value ? parseISO(field.value) : NOW}
                    selected={field.value ? parseISO(field.value) : undefined}
                    disabled={{ before: parseISO(TODAY_YMD) }}
                    onSelect={(date) => {
                      if (!date) return;
                      const ymd = format(date, "yyyy-MM-dd");
                      field.onChange(ymd);
                      resetTimeIfTaken(form.getValues("facility"), ymd);
                    }}
                  />
                </PopoverContent>
              </Popover>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="time"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="appt-time">Time</FieldLabel>
              <Select
                items={timeItems}
                value={field.value}
                onValueChange={field.onChange}
                disabled={freeSlots.length === 0}
              >
                <SelectTrigger
                  id="appt-time"
                  className="w-full tabular-nums"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue
                    placeholder={freeSlots.length ? "Select" : "No free slots"}
                  />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {morningSlots.length > 0 && (
                    <SelectGroup>
                      <SelectLabel>Morning</SelectLabel>
                      {morningSlots.map((slot) => (
                        <SelectItem
                          key={slot}
                          value={slot}
                          className="tabular-nums"
                        >
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  )}
                  {afternoonSlots.length > 0 && (
                    <SelectGroup>
                      <SelectLabel>Afternoon</SelectLabel>
                      {afternoonSlots.map((slot) => (
                        <SelectItem
                          key={slot}
                          value={slot}
                          className="tabular-nums"
                        >
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  )}
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          control={form.control}
          name="dock"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="appt-dock">Dock</FieldLabel>
              <Select
                items={dockItems}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="appt-dock"
                  className="w-full"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {dockItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{existing ? "Reschedule" : "Schedule"}</Button>
      </DialogFooter>
    </form>
  );
}

function AppointmentDialog({
  state,
  appointments,
  defaultDate,
  onOpenChange,
  onSubmit,
}: {
  state: DialogModeState | null;
  appointments: DockAppointment[];
  defaultDate: string;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: AppointmentFormValues, state: DialogModeState) => void;
}) {
  const isReschedule = state?.mode === "reschedule";
  return (
    <Dialog open={state !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isReschedule ? "Reschedule appointment" : "Schedule appointment"}
          </DialogTitle>
          <DialogDescription>
            {isReschedule
              ? "Move this dock appointment to another free slot."
              : "Book a dock slot for a pickup or delivery."}
          </DialogDescription>
        </DialogHeader>
        {state && (
          <AppointmentFormBody
            state={state}
            appointments={appointments}
            defaultDate={defaultDate}
            onCancel={() => onOpenChange(false)}
            onSubmit={onSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function AppointmentKpis({
  appointments,
}: {
  appointments: DockAppointment[];
}) {
  const todayList = appointments.filter(
    (a) => a.date === TODAY_YMD && a.status !== "cancelled"
  );
  const completedToday = todayList.filter((a) => a.status === "completed");
  const checkedIn = appointments.filter((a) => a.status === "checked-in");
  const upcoming = appointments.filter(isUpcomingAppt);
  const nextScheduled = upcoming
    .filter(
      (a) =>
        a.status === "scheduled" &&
        (a.date > TODAY_YMD || a.time >= NOW_HM)
    )
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))[0];
  const weekList = appointments.filter(isThisWeekAppt);
  const noShows = weekList.filter((a) => a.status === "no-show").length;
  const cancelled = weekList.filter((a) => a.status === "cancelled").length;
  const completionPct = todayList.length
    ? Math.round((completedToday.length / todayList.length) * 100)
    : 0;

  const kpis = [
    {
      label: "Today's appointments",
      value: `${todayList.length}`,
      note:
        nextScheduled && nextScheduled.date === TODAY_YMD
          ? `Next at ${nextScheduled.time}`
          : "No more slots booked today",
    },
    {
      label: "Completed",
      value: `${completedToday.length}`,
      suffix: `/ ${todayList.length}`,
      note: `${completionPct}% of today's schedule`,
    },
    {
      label: "Checked in",
      value: `${checkedIn.length}`,
      note: checkedIn[0]
        ? `At ${placeName(checkedIn[0].facility)}, dock ${checkedIn[0].dock}`
        : "No trucks at the dock",
    },
    {
      label: "Upcoming",
      value: `${upcoming.length}`,
      note: nextScheduled
        ? `Next ${nextScheduled.carrier} at ${nextScheduled.time}`
        : "Nothing scheduled",
    },
    {
      label: "No-shows and cancelled",
      value: `${noShows + cancelled}`,
      note: `${noShows} no-show, ${cancelled} cancelled this week`,
    },
  ];

  return (
    <Card className="overflow-hidden py-0">
      <div className="bg-border grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-5">
        {kpis.map((item, idx) => (
          <div
            key={item.label}
            className={cn(
              "bg-card space-y-1 p-4",
              idx === kpis.length - 1 && "col-span-2 lg:col-span-1"
            )}
          >
            <p className="text-muted-foreground text-xs">{item.label}</p>
            <p className="flex items-baseline gap-1">
              <span className="font-display text-2xl tabular-nums">
                {item.value}
              </span>
              {item.suffix && (
                <span className="text-muted-foreground text-sm tabular-nums">
                  {item.suffix}
                </span>
              )}
            </p>
            <p className="text-muted-foreground truncate text-xs">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

type SortKey =
  | "datetime"
  | "shipment"
  | "facility"
  | "type"
  | "carrier"
  | "status";

const SORT_COLUMNS: { key: SortKey; label: string }[] = [
  { key: "datetime", label: "Date & time" },
  { key: "shipment", label: "Shipment" },
  { key: "facility", label: "Facility" },
  { key: "type", label: "Type" },
  { key: "carrier", label: "Carrier" },
  { key: "status", label: "Status" },
];

const TAB_MATCHERS: Record<string, (a: DockAppointment) => boolean> = {
  upcoming: isUpcomingAppt,
  today: (a) => a.date === TODAY_YMD,
  past: (a) => !isUpcomingAppt(a),
  all: () => true,
};

function sortKeyValue(a: DockAppointment, key: SortKey): string | number {
  switch (key) {
    case "datetime":
      return `${a.date} ${a.time}`;
    case "shipment":
      return a.shipmentId;
    case "facility":
      return placeName(a.facility);
    case "type":
      return a.type;
    case "carrier":
      return a.carrier;
    case "status":
      return STATUS_ORDER.indexOf(a.status);
  }
}

function AppointmentRowMenu({
  appointment,
  onStatusChange,
  onReschedule,
  onCancel,
}: {
  appointment: DockAppointment;
  onStatusChange: (a: DockAppointment, nextStatus: AppointmentStatus) => void;
  onReschedule: (a: DockAppointment) => void;
  onCancel: (a: DockAppointment) => void;
}) {
  const isScheduled = appointment.status === "scheduled";
  const isCheckedIn = appointment.status === "checked-in";
  const canReschedule =
    isScheduled ||
    appointment.status === "no-show" ||
    appointment.status === "cancelled";

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Actions for ${appointment.shipmentId} at ${appointment.time}`}
          />
        }
      >
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem
          disabled={!isScheduled}
          onClick={() => onStatusChange(appointment, "checked-in")}
        >
          <LogIn /> Check in
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={!isCheckedIn}
          onClick={() => onStatusChange(appointment, "completed")}
        >
          <CircleCheck /> Complete
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={!isScheduled}
          onClick={() => onStatusChange(appointment, "no-show")}
        >
          <UserX /> Mark no-show
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={!canReschedule}
          onClick={() => onReschedule(appointment)}
        >
          <CalendarClock /> Reschedule
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          disabled={!isScheduled && !isCheckedIn}
          onClick={() => onCancel(appointment)}
        >
          <X /> Cancel
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function BookedDayButton(props: React.ComponentProps<typeof DayButton>) {
  const booked = Boolean(props.modifiers?.booked);
  return (
    <CalendarDayButton {...props} className="aspect-auto h-9">
      {props.children}
      {booked && (
        <>
          <span
            aria-hidden="true"
            className="bg-primary in-data-[selected-single=true]:bg-primary-foreground absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full opacity-100!"
          />
          <span className="sr-only">, has appointments</span>
        </>
      )}
    </CalendarDayButton>
  );
}

export function AppointmentsView() {
  const [appointments, setAppointments] =
    React.useState<DockAppointment[]>(appointmentsSeed);
  const [tab, setTab] = React.useState("upcoming");
  const [facilityFilter, setFacilityFilter] = React.useState("all");
  const [dayFilter, setDayFilter] = React.useState<string | null>(null);
  const [selectedSlotDate, setSelectedSlotDate] = React.useState(TODAY_YMD);
  const [slotFacility, setSlotFacility] = React.useState("redhook");
  const [calendarMonth, setCalendarMonth] = React.useState(NOW);
  const [dialogState, setDialogState] =
    React.useState<DialogModeState | null>(null);
  const [sort, setSort] = React.useState<{ key: SortKey; dir: "asc" | "desc" }>({
    key: "datetime",
    dir: "asc",
  });

  const nextIdCounter = React.useRef(appointmentsSeed.length + 1);

  const setAppointmentStatus = (id: string, status: AppointmentStatus) =>
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );

  const scopedList = appointments.filter(
    (a) =>
      (facilityFilter === "all" || a.facility === facilityFilter) &&
      (!dayFilter || a.date === dayFilter)
  );

  const tabCounts = {
    upcoming: scopedList.filter(TAB_MATCHERS.upcoming).length,
    today: scopedList.filter(TAB_MATCHERS.today).length,
    past: scopedList.filter(TAB_MATCHERS.past).length,
    all: scopedList.filter(TAB_MATCHERS.all).length,
  };

  const thisWeekCount = appointments.filter(isThisWeekAppt).length;

  const visibleRows = scopedList
    .filter(TAB_MATCHERS[tab] ?? TAB_MATCHERS.all)
    .sort((a, b) => {
      const av = sortKeyValue(a, sort.key);
      const bv = sortKeyValue(b, sort.key);
      const primary =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      const secondary = `${a.date} ${a.time}`.localeCompare(
        `${b.date} ${b.time}`
      );
      return (primary || secondary) * (sort.dir === "asc" ? 1 : -1);
    });

  const bookedDates = React.useMemo(
    () =>
      Array.from(
        new Set(appointments.filter(isActiveAppt).map((a) => a.date))
      ).map((d) => parseISO(d)),
    [appointments]
  );

  const slotStatuses = slotTimes.map((time) => ({
    time,
    taken: isSlotTaken(appointments, slotFacility, selectedSlotDate, time),
    past: isPastSlot(selectedSlotDate, time),
  }));
  const freeSlotCount = slotStatuses.filter((s) => !s.taken && !s.past).length;
  const datePassed = selectedSlotDate < TODAY_YMD;

  const formatApptWhen = (dateYmd: string, timeHm: string) =>
    `${format(parseISO(dateYmd), "EEE, MMM d")} at ${timeHm}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground text-sm">
            Book and track dock slots for pickups and deliveries
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setDialogState({ mode: "create" })}
        >
          <CalendarPlus />
          Schedule appointment
        </Button>
      </div>

      <AppointmentKpis appointments={appointments} />

      <section className="space-y-4" aria-labelledby="scheduler-heading">
        <h2 id="scheduler-heading" className="text-sm font-semibold">
          Appointment scheduler
        </h2>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Card className="gap-0 pb-0">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center gap-2">
                Upcoming appointments
                <Badge variant="secondary" className="tabular-nums">
                  {thisWeekCount} this week
                </Badge>
              </CardTitle>
              <CardDescription>
                {facilityFilter === "all"
                  ? "Dock bookings across all facilities"
                  : `Dock bookings at ${placeName(facilityFilter)}`}
              </CardDescription>
            </CardHeader>

            <div className="flex flex-wrap items-center gap-2 border-b px-4 py-3">
              <Tabs value={tab} onValueChange={setTab}>
                <TabsList>
                  <TabsTrigger value="upcoming">
                    Upcoming{" "}
                    <span className="text-muted-foreground tabular-nums">
                      {tabCounts.upcoming}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="today">
                    Today{" "}
                    <span className="text-muted-foreground tabular-nums">
                      {tabCounts.today}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="past">
                    Past{" "}
                    <span className="text-muted-foreground tabular-nums">
                      {tabCounts.past}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="all">
                    All{" "}
                    <span className="text-muted-foreground tabular-nums">
                      {tabCounts.all}
                    </span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {dayFilter && (
                <Button
                  type="button"
                  variant="secondary"
                  aria-label={`Clear day filter ${format(parseISO(dayFilter), "MMM d")}`}
                  onClick={() => setDayFilter(null)}
                >
                  {format(parseISO(dayFilter), "MMM d")}
                  <X />
                </Button>
              )}

              <Select
                items={FACILITY_FILTER_ITEMS}
                value={facilityFilter}
                onValueChange={(val) => setFacilityFilter(val ?? "all")}
              >
                <SelectTrigger
                  className="ms-auto w-44"
                  aria-label="Filter by facility"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end" alignItemWithTrigger={false}>
                  <SelectGroup>
                    {FACILITY_FILTER_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <CardContent className="flex flex-1 flex-col p-0">
              {visibleRows.length === 0 ? (
                <Empty className="py-12">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <CalendarX2 />
                    </EmptyMedia>
                    <EmptyTitle>No appointments</EmptyTitle>
                    <EmptyDescription>
                      Nothing matches these filters. Try another tab or
                      facility, or book a new slot.
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setDialogState({ mode: "create" })}
                    >
                      <CalendarClock />
                      Schedule appointment
                    </Button>
                  </EmptyContent>
                </Empty>
              ) : (
                <div className="relative lg:flex-1">
                  <div className="overflow-x-auto lg:absolute lg:inset-0 lg:overflow-y-auto">
                    <table className="w-full min-w-[760px] text-sm">
                      <thead className="bg-card sticky top-0 z-10">
                        <tr className="bg-muted/40 text-muted-foreground border-b text-xs">
                          {SORT_COLUMNS.map((col) => {
                            const active = sort.key === col.key;
                            const Icon = active
                              ? sort.dir === "asc"
                                ? ArrowUp
                                : ArrowDown
                              : ArrowUpDown;
                            return (
                              <th
                                key={col.key}
                                aria-sort={
                                  active
                                    ? sort.dir === "asc"
                                      ? "ascending"
                                      : "descending"
                                    : "none"
                                }
                                className="px-2 py-1 text-start font-medium"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSort((prev) =>
                                      prev.key === col.key
                                        ? {
                                            key: col.key,
                                            dir:
                                              prev.dir === "asc"
                                                ? "desc"
                                                : "asc",
                                          }
                                        : { key: col.key, dir: "asc" }
                                    )
                                  }
                                  className="hover:text-foreground focus-visible:ring-ring/50 inline-flex h-7 items-center gap-1 rounded-md px-2 outline-none focus-visible:ring-[3px]"
                                >
                                  {col.label}
                                  <Icon
                                    className={cn(
                                      "size-3",
                                      !active && "opacity-50"
                                    )}
                                  />
                                </button>
                              </th>
                            );
                          })}
                          <th className="w-12 px-4 py-1">
                            <span className="sr-only">Actions</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {visibleRows.map((appt) => {
                          const shp = shipmentById(appt.shipmentId);
                          return (
                            <tr key={appt.id} className="hover:bg-muted/30">
                              <td className="px-4 py-2.5">
                                <p className="font-medium whitespace-nowrap tabular-nums">
                                  {format(parseISO(appt.date), "EEE, MMM d")}
                                </p>
                                <p className="text-muted-foreground text-xs tabular-nums">
                                  {appt.time} · Dock {appt.dock}
                                </p>
                              </td>
                              <td className="px-4 py-2.5">
                                <Link
                                  href={`/dashboard/logistics/shipments?id=${appt.shipmentId}`}
                                  className="font-medium whitespace-nowrap tabular-nums underline-offset-4 hover:underline"
                                >
                                  {appt.shipmentId}
                                </Link>
                                <p className="text-muted-foreground text-xs">
                                  {shp?.client}
                                </p>
                              </td>
                              <td className="px-4 py-2.5 whitespace-nowrap">
                                {placeName(appt.facility)}
                              </td>
                              <td className="px-4 py-2.5">
                                <Badge variant="outline">{appt.type}</Badge>
                              </td>
                              <td className="px-4 py-2.5 whitespace-nowrap">
                                {appt.carrier}
                              </td>
                              <td className="px-4 py-2.5">
                                <AppointmentStatusLabel status={appt.status} />
                              </td>
                              <td className="px-4 py-2.5 text-end">
                                <AppointmentRowMenu
                                  appointment={appt}
                                  onStatusChange={(a, nextStatus) => {
                                    setAppointmentStatus(a.id, nextStatus);
                                    toast.success(
                                      `${appointmentStatusMeta[nextStatus].label}: ${a.shipmentId}`,
                                      {
                                        description: `${placeName(a.facility)}, ${formatApptWhen(a.date, a.time)}`,
                                      }
                                    );
                                  }}
                                  onReschedule={(a) =>
                                    setDialogState({
                                      mode: "reschedule",
                                      appointment: a,
                                    })
                                  }
                                  onCancel={(a) => {
                                    const prevStatus = a.status;
                                    setAppointmentStatus(a.id, "cancelled");
                                    toast("Appointment cancelled", {
                                      description: `${a.shipmentId} at ${placeName(a.facility)}, ${formatApptWhen(a.date, a.time)}`,
                                      duration: 8000,
                                      action: {
                                        label: "Undo",
                                        onClick: () =>
                                          setAppointmentStatus(a.id, prevStatus),
                                      },
                                    });
                                  }}
                                />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="gap-0">
            <CardHeader className="border-b pb-4">
              <CardTitle>Calendar</CardTitle>
              <CardDescription>
                Pick a day to filter the table and book a slot
              </CardDescription>
            </CardHeader>

            <CardContent className="border-b py-3">
              <Calendar
                mode="single"
                required
                month={calendarMonth}
                onMonthChange={setCalendarMonth}
                today={NOW}
                selected={parseISO(selectedSlotDate)}
                onSelect={(date) => {
                  if (!date) return;
                  const ymd = format(date, "yyyy-MM-dd");
                  setSelectedSlotDate(ymd);
                  setDayFilter(ymd);
                  setTab("all");
                }}
                modifiers={{ booked: bookedDates }}
                className="w-full p-0"
                classNames={{ root: "w-full" }}
                components={{ DayButton: BookedDayButton }}
              />
            </CardContent>

            <CardContent className="flex flex-1 flex-col gap-3 pt-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold tabular-nums">
                    {freeSlotCount}{" "}
                    {freeSlotCount === 1 ? "slot" : "slots"} available
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {format(parseISO(selectedSlotDate), "EEEE, MMM d")}
                  </p>
                </div>

                <Select
                  items={FACILITY_ITEMS}
                  value={slotFacility}
                  onValueChange={(val) => setSlotFacility(val ?? "redhook")}
                >
                  <SelectTrigger
                    className="w-36"
                    aria-label="Facility for slots"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align="end" alignItemWithTrigger={false}>
                    <SelectGroup>
                      {FACILITY_ITEMS.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {datePassed ? (
                <p className="text-muted-foreground flex flex-1 items-center justify-center rounded-lg border border-dashed p-4 text-center text-xs">
                  This day has passed. Pick today or a later date to book a
                  slot.
                </p>
              ) : (
                <div className="flex flex-1 flex-col gap-3">
                  {[
                    {
                      label: "Morning",
                      items: slotStatuses.filter((s) => isMorning(s.time)),
                    },
                    {
                      label: "Afternoon",
                      items: slotStatuses.filter((s) => !isMorning(s.time)),
                    },
                  ].map((period) => (
                    <div key={period.label} className="space-y-1.5">
                      <p className="text-muted-foreground text-xs">
                        {period.label}
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {period.items.map((slot) => {
                          const disabled = slot.taken || slot.past;
                          return (
                            <Button
                              key={slot.time}
                              type="button"
                              variant="outline"
                              disabled={disabled}
                              aria-label={`${slot.time}, ${
                                slot.taken
                                  ? "booked"
                                  : slot.past
                                    ? "passed"
                                    : "available"
                              }`}
                              className={cn(
                                "tabular-nums",
                                slot.taken && "line-through"
                              )}
                              onClick={() =>
                                setDialogState({
                                  mode: "create",
                                  prefill: {
                                    date: selectedSlotDate,
                                    time: slot.time,
                                    facility: slotFacility,
                                  },
                                })
                              }
                            >
                              {slot.time}
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <AppointmentDialog
        state={dialogState}
        appointments={appointments}
        defaultDate={selectedSlotDate}
        onOpenChange={(open) => {
          if (!open) setDialogState(null);
        }}
        onSubmit={(values, state) => {
          if (state.mode === "reschedule") {
            setAppointments((prev) =>
              prev.map((a) =>
                a.id === state.appointment.id
                  ? { ...a, ...values, status: "scheduled" }
                  : a
              )
            );
            toast.success("Appointment rescheduled", {
              description: `${values.shipmentId} moved to ${formatApptWhen(values.date, values.time)}`,
            });
          } else {
            const id = `a${nextIdCounter.current++}`;
            setAppointments((prev) => [
              ...prev,
              { id, ...values, status: "scheduled" },
            ]);
            toast.success("Appointment scheduled", {
              description: `${values.shipmentId} at ${placeName(values.facility)}, ${formatApptWhen(values.date, values.time)}, dock ${values.dock}`,
            });
          }
          setDialogState(null);
        }}
      />
    </div>
  );
}
