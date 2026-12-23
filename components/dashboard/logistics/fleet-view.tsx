"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { addYears, differenceInCalendarDays, format, parseISO } from "date-fns";
import {
  CircleCheck,
  Download,
  MapPin,
  MoreHorizontal,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  Truck,
  UserRound,
  Wrench,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  NOW,
  clock,
  delayMinutes,
  driverById,
  drivers,
  generateAvatarFallback,
  nextStop,
  number,
  places,
  vehicleStatusMeta,
  vehicles as initialVehicles,
  warehouses,
  type Vehicle,
  type VehicleStatus,
} from "@/data/logistics";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  DialogClose,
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
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DotLabel,
  Meter,
  VehicleStatusLabel,
} from "@/components/dashboard/logistics/logistics-primitives";

const VEHICLE_TYPES = [
  "Box truck",
  "Semi trailer",
  "Cargo van",
  "Reefer truck",
] as const;

const ISSUE_DOTS = {
  overdue: "bg-rose-500",
  due: "bg-amber-500",
} as const;

const isVehicleOnRoad = (v: Vehicle) =>
  v.status === "on-route" || v.status === "delayed";
const isServiceDueSoon = (v: Vehicle) => v.nextServiceKm - v.mileageKm <= 1000;
const formatIsoDate = (iso: string) => format(parseISO(iso), "MMM d, yyyy");

type FleetIssue = {
  key: string;
  vehicle: Vehicle;
  kind: "service" | "registration" | "insurance";
  level: "overdue" | "due";
  label: string;
  detail: string;
};

function computeVehicleIssues(v: Vehicle): FleetIssue[] {
  const issues: FleetIssue[] = [];
  const kmLeft = v.nextServiceKm - v.mileageKm;
  if (kmLeft <= 1000) {
    const overdue = kmLeft < 0;
    issues.push({
      key: `${v.id}-service`,
      vehicle: v,
      kind: "service",
      level: overdue ? "overdue" : "due",
      label: overdue ? "Service overdue" : "Service due soon",
      detail: overdue
        ? `${number.format(-kmLeft)} km past interval`
        : `${number.format(kmLeft)} km to interval`,
    });
  }

  const docs: [
    "registration" | "insurance",
    string,
    string,
  ][] = [
    ["registration", "Registration", v.registrationExpiry],
    ["insurance", "Insurance", v.insuranceExpiry],
  ];
  for (const [kind, title, expiry] of docs) {
    const daysLeft = differenceInCalendarDays(parseISO(expiry), NOW);
    if (daysLeft > 60) continue;
    const overdue = daysLeft < 0;
    issues.push({
      key: `${v.id}-${kind}`,
      vehicle: v,
      kind,
      level: overdue ? "overdue" : "due",
      label: overdue ? `${title} expired` : `${title} expiring`,
      detail: `${overdue ? "Expired" : "Expires"} ${formatIsoDate(expiry)}`,
    });
  }

  return issues;
}

const hasComplianceIssue = (v: Vehicle) =>
  computeVehicleIssues(v).some((item) => item.kind !== "service");

function escapeCsvCell(value: unknown): string {
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const intRangeString = (fieldLabel: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, `Enter ${fieldLabel} as a whole number`)
    .refine((val) => Number(val) >= min && Number(val) <= max, {
      message: `Use a value between ${min} and ${max}`,
    });

const DEFAULT_NEW_VEHICLE = {
  id: "",
  type: "Cargo van" as Vehicle["type"],
  plate: "",
  home: "redhook",
  capacityKg: "1400",
  mileageKm: "0",
};

const WAREHOUSE_ITEMS = warehouses.map((w) => ({
  value: w.id,
  label: w.name,
}));

const TYPE_ITEMS = VEHICLE_TYPES.map((t) => ({ value: t, label: t }));

const STATUS_FILTER_ITEMS = [
  { value: "all", label: "All statuses" },
  ...(Object.keys(vehicleStatusMeta) as VehicleStatus[]).map((status) => ({
    value: status,
    label: vehicleStatusMeta[status].label,
  })),
];

const TYPE_FILTER_ITEMS = [{ value: "all", label: "All types" }, ...TYPE_ITEMS];

const WAREHOUSE_FILTER_ITEMS = [
  { value: "all", label: "All warehouses" },
  ...WAREHOUSE_ITEMS,
];

function AddVehicleDialog({
  open,
  onOpenChange,
  vehicles,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicles: Vehicle[];
  onAdd: (vehicle: Vehicle) => void;
}) {
  const schema = React.useMemo(() => {
    const existingIds = new Set(vehicles.map((v) => v.id));
    const existingPlates = new Set(vehicles.map((v) => v.plate.toUpperCase()));
    return z.object({
      id: z
        .string()
        .trim()
        .regex(/^(TRK|VAN)-\d{3}$/i, "Use the format TRK-123 or VAN-123")
        .refine((val) => !existingIds.has(val.toUpperCase()), {
          message: "This vehicle ID is already in use",
        }),
      type: z.enum(VEHICLE_TYPES),
      plate: z
        .string()
        .trim()
        .min(4, "Use at least 4 characters")
        .max(12, "Use 12 characters or fewer")
        .refine((val) => !existingPlates.has(val.toUpperCase()), {
          message: "This plate is already registered",
        }),
      home: z.string().min(1, "Pick a home warehouse"),
      capacityKg: intRangeString("capacity", 100, 40000),
      mileageKm: intRangeString("mileage", 0, 2000000),
    });
  }, [vehicles]);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_NEW_VEHICLE,
  });

  React.useEffect(() => {
    if (open) form.reset(DEFAULT_NEW_VEHICLE);
  }, [open, form]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form
          noValidate
          onSubmit={form.handleSubmit((values) => {
            const depot = places[values.home];
            const mileageKm = Number(values.mileageKm);
            const todayIso = format(NOW, "yyyy-MM-dd");
            const nextYearIso = format(addYears(NOW, 1), "yyyy-MM-dd");
            onAdd({
              id: values.id.toUpperCase(),
              type: values.type,
              plate: values.plate.toUpperCase(),
              driverId: null,
              status: "idle",
              home: depot.id,
              location: { lng: depot.lng, lat: depot.lat },
              speedKmh: 0,
              loadKg: 0,
              capacityKg: Number(values.capacityKg),
              fuel: 100,
              engineTempC: 0,
              mileageKm,
              nextServiceKm: mileageKm + 15000,
              lastServiced: todayIso,
              insuranceExpiry: nextYearIso,
              registrationExpiry: nextYearIso,
            });
            onOpenChange(false);
          })}
          className="grid gap-4"
        >
          <DialogHeader>
            <DialogTitle>Add vehicle</DialogTitle>
            <DialogDescription>
              The vehicle joins the fleet as idle at its home warehouse.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                control={form.control}
                name="id"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="vehicle-id">Vehicle ID</FieldLabel>
                    <Input
                      {...field}
                      id="vehicle-id"
                      placeholder="TRK-123"
                      autoComplete="off"
                      autoFocus
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="type"
                render={({ field }) => (
                  <Field>
                    <FieldLabel htmlFor="vehicle-type">Type</FieldLabel>
                    <Select
                      items={TYPE_ITEMS}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger id="vehicle-type" className="w-full">
                        <SelectValue />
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
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="plate"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="vehicle-plate">
                      Registration plate
                    </FieldLabel>
                    <Input
                      {...field}
                      id="vehicle-plate"
                      placeholder="NY 12-ABC"
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="home"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="vehicle-home">
                      Home warehouse
                    </FieldLabel>
                    <Select
                      items={WAREHOUSE_ITEMS}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="vehicle-home"
                        className="w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select a warehouse" />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {WAREHOUSE_ITEMS.map((item) => (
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
                name="capacityKg"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="vehicle-capacity">
                      Capacity (kg)
                    </FieldLabel>
                    <Input
                      {...field}
                      id="vehicle-capacity"
                      inputMode="numeric"
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="mileageKm"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="vehicle-mileage">
                      Mileage (km)
                    </FieldLabel>
                    <Input
                      {...field}
                      id="vehicle-mileage"
                      inputMode="numeric"
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </div>

            <FieldDescription>
              Next service is set 15,000 km out. Registration and insurance run
              for one year.
            </FieldDescription>
          </FieldGroup>

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Add vehicle</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

const UNASSIGNED_VALUE = "none";

function AssignDriverDialog({
  open,
  vehicle,
  vehicles,
  onOpenChange,
  onAssign,
}: {
  open: boolean;
  vehicle: Vehicle | null;
  vehicles: Vehicle[];
  onOpenChange: (open: boolean) => void;
  onAssign: (vehicle: Vehicle, driverId: string | null) => void;
}) {
  const [selectedDriver, setSelectedDriver] = React.useState(
    vehicle?.driverId ?? UNASSIGNED_VALUE
  );

  const availableDrivers = drivers.filter(
    (d) =>
      d.id === vehicle?.driverId ||
      !vehicles.some((v) => v.driverId === d.id)
  );
  const currentDriver = vehicle ? driverById(vehicle.driverId) : null;
  const freeDriverCount = availableDrivers.filter(
    (d) => d.id !== vehicle?.driverId
  ).length;

  const driverItems = [
    { value: UNASSIGNED_VALUE, label: "Unassigned" },
    ...availableDrivers.map((d) => ({
      value: d.id,
      label: `${d.name} · ${d.team}`,
    })),
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (vehicle) {
              onAssign(
                vehicle,
                selectedDriver === UNASSIGNED_VALUE ? null : selectedDriver
              );
            }
          }}
        >
          <DialogHeader>
            <DialogTitle>Assign driver</DialogTitle>
            <DialogDescription>
              {vehicle
                ? `${vehicle.id} is ${
                    currentDriver
                      ? `driven by ${currentDriver.name}`
                      : "unassigned"
                  }.`
                : null}
            </DialogDescription>
          </DialogHeader>

          <Field>
            <FieldLabel htmlFor="assign-driver">Driver</FieldLabel>
            <Select
              items={driverItems}
              value={selectedDriver}
              onValueChange={(val) => setSelectedDriver(val ?? UNASSIGNED_VALUE)}
            >
              <SelectTrigger id="assign-driver" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  <SelectItem value={UNASSIGNED_VALUE}>Unassigned</SelectItem>
                  {availableDrivers.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.name}{" "}
                      <span className="text-muted-foreground">{d.team}</span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldDescription>
              {freeDriverCount
                ? `${freeDriverCount} ${
                    freeDriverCount === 1 ? "driver is" : "drivers are"
                  } without a vehicle.`
                : "Every driver has a vehicle. Unassign one to free them up."}
            </FieldDescription>
          </Field>

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button
              type="submit"
              disabled={selectedDriver === (vehicle?.driverId ?? UNASSIGNED_VALUE)}
            >
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FleetKpis({ vehicles }: { vehicles: Vehicle[] }) {
  const onRoad = vehicles.filter(isVehicleOnRoad);
  const delayedCount = onRoad.filter((v) => v.status === "delayed").length;
  const idleCount = vehicles.filter((v) => v.status === "idle").length;
  const maintCount = vehicles.filter((v) => v.status === "maintenance").length;
  const avgLoadPct = onRoad.length
    ? Math.round(
        (onRoad.reduce((sum, v) => sum + v.loadKg / v.capacityKg, 0) /
          onRoad.length) *
          100
      )
    : 0;
  const dueService = vehicles.filter(isServiceDueSoon);
  const pastServiceCount = dueService.filter(
    (v) => v.mileageKm > v.nextServiceKm
  ).length;
  const complianceCount = vehicles.filter(hasComplianceIssue).length;

  const kpis = [
    {
      label: "Total vehicles",
      value: `${vehicles.length}`,
      note: `${idleCount} idle, ${maintCount} in workshop`,
    },
    {
      label: "On the road",
      value: `${onRoad.length}`,
      suffix: `/ ${vehicles.length}`,
      note: delayedCount ? `${delayedCount} running late` : "All on schedule",
    },
    {
      label: "Average load factor",
      value: `${avgLoadPct}%`,
      note: `Across ${onRoad.length} active vehicles`,
    },
    {
      label: "Service due",
      value: `${dueService.length}`,
      note: pastServiceCount
        ? `${pastServiceCount} past the interval`
        : "Within 1,000 km",
    },
    {
      label: "Compliance issues",
      value: `${complianceCount}`,
      note: "Expiring within 60 days",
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

function MaintenanceComplianceCard({
  vehicles,
  booked,
  onBook,
}: {
  vehicles: Vehicle[];
  booked: Set<string>;
  onBook: (issue: FleetIssue) => void;
}) {
  const issues = vehicles
    .flatMap(computeVehicleIssues)
    .sort(
      (a, b) =>
        Number(b.level === "overdue") - Number(a.level === "overdue")
    );
  const impactedIds = new Set(issues.map((i) => i.vehicle.id));
  const openCount = issues.filter((i) => !booked.has(i.key)).length;
  const upcomingService = vehicles
    .filter((v) => !impactedIds.has(v.id))
    .sort(
      (a, b) =>
        a.nextServiceKm - a.mileageKm - (b.nextServiceKm - b.mileageKm)
    );

  const actionLabel = (issue: FleetIssue, done: boolean) =>
    issue.kind === "service"
      ? done
        ? "Service booked"
        : "Schedule service"
      : done
        ? "Renewal started"
        : "Start renewal";

  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="border-b pb-4">
        <CardTitle>Maintenance & compliance</CardTitle>
        <CardDescription className="tabular-nums">
          {issues.length > 0
            ? `${openCount} open of ${issues.length} issues on ${impactedIds.size} vehicles`
            : "Every vehicle is serviced and compliant"}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col p-0">
        {issues.length === 0 ? (
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ShieldCheck />
              </EmptyMedia>
              <EmptyTitle>No open issues</EmptyTitle>
              <EmptyDescription>
                Nothing is due for service and no papers expire in the next 60
                days.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-muted/40 text-muted-foreground text-xs">
                <tr className="border-b">
                  <th className="px-4 py-2 text-start font-medium">Vehicle</th>
                  <th className="px-4 py-2 text-start font-medium">Issue</th>
                  <th className="px-4 py-2 text-start font-medium">Detail</th>
                  <th className="px-4 py-2 text-start font-medium">
                    Last serviced
                  </th>
                  <th className="px-4 py-2 text-end font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {issues.map((issue) => {
                  const done = booked.has(issue.key);
                  return (
                    <tr key={issue.key} className="hover:bg-muted/30">
                      <td className="px-4 py-2.5">
                        <p className="font-medium tabular-nums">
                          {issue.vehicle.id}
                        </p>
                        <p className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
                          {issue.vehicle.plate}
                        </p>
                      </td>
                      <td className="px-4 py-2.5">
                        <DotLabel
                          dot={ISSUE_DOTS[issue.level]}
                          className="text-foreground"
                        >
                          {issue.label}
                        </DotLabel>
                      </td>
                      <td className="text-muted-foreground px-4 py-2.5 whitespace-nowrap tabular-nums">
                        {issue.detail}
                      </td>
                      <td className="text-muted-foreground px-4 py-2.5 whitespace-nowrap tabular-nums">
                        {formatIsoDate(issue.vehicle.lastServiced)}
                      </td>
                      <td className="px-4 py-2.5 text-end">
                        {done ? (
                          <DotLabel dot="bg-emerald-500">
                            {actionLabel(issue, true)}
                          </DotLabel>
                        ) : (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => onBook(issue)}
                          >
                            {actionLabel(issue, false)}
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {upcomingService.length > 0 && (
          <div className="flex-1 border-t px-4 py-4">
            <p className="text-muted-foreground mb-3 text-xs font-medium">
              Upcoming service, rest of the fleet
            </p>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {upcomingService.map((v) => {
                const kmLeft = v.nextServiceKm - v.mileageKm;
                return (
                  <li key={v.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-medium tabular-nums">{v.id}</span>
                      <span className="text-muted-foreground tabular-nums">
                        {number.format(kmLeft)} km left
                      </span>
                    </div>
                    <Meter
                      value={100 - (kmLeft / 15000) * 100}
                      label={`${v.id} service interval used`}
                      barClassName={kmLeft <= 2000 ? "bg-amber-500" : undefined}
                    />
                    <p className="text-muted-foreground text-[11px] tabular-nums">
                      {v.type} · {number.format(v.mileageKm)} km driven
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function DriversCard({ vehicles }: { vehicles: Vehicle[] }) {
  const assignments = drivers.map((driver) => ({
    driver,
    vehicle: vehicles.find((v) => v.driverId === driver.id) ?? null,
  }));
  const onRoadCount = assignments.filter(
    (a) => a.vehicle && isVehicleOnRoad(a.vehicle)
  ).length;
  const teams = Array.from(new Set(drivers.map((d) => d.team))).map((team) => {
    const members = assignments.filter((a) => a.driver.team === team);
    return {
      team,
      drivers: members.length,
      onRoad: members.filter((a) => a.vehicle && isVehicleOnRoad(a.vehicle))
        .length,
    };
  });

  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="border-b pb-4">
        <CardTitle>Drivers</CardTitle>
        <CardDescription className="tabular-nums">
          {onRoadCount} of {drivers.length} on the road
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col p-0">
        <div className="bg-border grid grid-cols-3 gap-px border-b">
          {teams.map((item) => (
            <div key={item.team} className="bg-card space-y-0.5 px-4 py-3">
              <p className="text-muted-foreground truncate text-xs">
                {item.team}
              </p>
              <p className="text-sm tabular-nums">
                {item.onRoad}
                <span className="text-muted-foreground">
                  {" "}
                  / {item.drivers} out
                </span>
              </p>
            </div>
          ))}
        </div>

        <ul className="flex-1 divide-y">
          {assignments.map(({ driver, vehicle }) => (
            <li key={driver.id} className="flex items-center gap-3 px-4 py-2.5">
              <Avatar>
                <AvatarImage src={driver.avatar} alt="" />
                <AvatarFallback>
                  {generateAvatarFallback(driver.name).slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{driver.name}</p>
                <p className="text-muted-foreground flex items-center gap-1 text-xs tabular-nums">
                  {driver.team}
                  <span aria-hidden="true">·</span>
                  <Star
                    className="size-3 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Rating</span>
                  {driver.rating.toFixed(1)}
                </p>
              </div>
              <div className="shrink-0 text-end">
                {vehicle ? (
                  <>
                    <p className="text-xs font-medium tabular-nums">
                      {vehicle.id}
                    </p>
                    <VehicleStatusLabel status={vehicle.status} />
                  </>
                ) : (
                  <DotLabel dot="bg-muted-foreground/50">No vehicle</DotLabel>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                nativeButton={false}
                render={
                  <a
                    href={`tel:${driver.phone.replace(/[^\d+]/g, "")}`}
                    aria-label={`Call ${driver.name}`}
                  />
                }
              >
                <Phone />
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

type FleetFilters = {
  query: string;
  status: string;
  type: string;
  home: string;
};

const EMPTY_FILTERS: FleetFilters = {
  query: "",
  status: "all",
  type: "all",
  home: "all",
};

function MileageServiceNote({ vehicle }: { vehicle: Vehicle }) {
  const kmLeft = vehicle.nextServiceKm - vehicle.mileageKm;
  if (kmLeft < 0) {
    return (
      <span className="text-rose-600 dark:text-rose-400">
        {number.format(-kmLeft)} km overdue
      </span>
    );
  }
  if (kmLeft <= 1000) {
    return (
      <span className="text-amber-600 dark:text-amber-400">
        Service in {number.format(kmLeft)} km
      </span>
    );
  }
  return <span>Service in {number.format(kmLeft)} km</span>;
}

export function FleetView() {
  const [vehicles, setVehicles] = React.useState<Vehicle[]>(initialVehicles);
  const [filters, setFilters] = React.useState<FleetFilters>(EMPTY_FILTERS);
  const [bookedIssues, setBookedIssues] = React.useState<Set<string>>(
    () => new Set()
  );
  const [addOpen, setAddOpen] = React.useState(false);
  const [assignOpen, setAssignOpen] = React.useState(false);
  const [assignVehicle, setAssignVehicle] = React.useState<Vehicle | null>(
    null
  );

  const setFilter = (key: keyof FleetFilters, value: string) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const hasActiveFilters =
    filters.query !== "" ||
    filters.status !== "all" ||
    filters.type !== "all" ||
    filters.home !== "all";

  const filteredVehicles = React.useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return vehicles.filter((v) => {
      if (filters.status !== "all" && v.status !== filters.status) return false;
      if (filters.type !== "all" && v.type !== filters.type) return false;
      if (filters.home !== "all" && v.home !== filters.home) return false;
      if (!q) return true;
      return [
        v.id,
        v.plate,
        v.type,
        places[v.home].name,
        driverById(v.driverId)?.name ?? "",
        v.route?.shipmentId ?? "",
      ].some((val) => val.toLowerCase().includes(q));
    });
  }, [vehicles, filters]);

  const patchVehicle = (id: string, patch: Partial<Vehicle>) =>
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...patch } : v))
    );

  const handleExportCsv = () => {
    const headers = [
      "Vehicle",
      "Registration",
      "Type",
      "Driver",
      "Shipment",
      "Home warehouse",
      "Load (kg)",
      "Capacity (kg)",
      "Fuel (%)",
      "Mileage (km)",
      "Next service (km)",
      "Status",
    ];
    const body = filteredVehicles.map((v) => [
      v.id,
      v.plate,
      v.type,
      driverById(v.driverId)?.name ?? "Unassigned",
      v.route?.shipmentId ?? "",
      places[v.home].name,
      v.loadKg,
      v.capacityKg,
      v.fuel,
      v.mileageKm,
      v.nextServiceKm,
      vehicleStatusMeta[v.status].label,
    ]);
    const csv = [headers, ...body]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fleet-${format(NOW, "yyyy-MM-dd")}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success(
      `Exported ${filteredVehicles.length} ${
        filteredVehicles.length === 1 ? "vehicle" : "vehicles"
      }`
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Fleet</h1>
          <p className="text-muted-foreground text-sm">
            Vehicles, drivers and service status across the network
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={filteredVehicles.length === 0}
            onClick={handleExportCsv}
          >
            <Download /> Export CSV
          </Button>
          <Button type="button" onClick={() => setAddOpen(true)}>
            <Plus /> Add vehicle
          </Button>
        </div>
      </div>

      <FleetKpis vehicles={vehicles} />

      <Card className="gap-0 pb-0">
        <CardHeader className="flex flex-col items-stretch gap-3 border-b pb-4 @4xl/card:grid">
          <div className="space-y-1.5">
            <CardTitle>Vehicles</CardTitle>
            <CardDescription className="tabular-nums">
              {hasActiveFilters
                ? `${filteredVehicles.length} of ${vehicles.length} vehicles`
                : `${vehicles.length} vehicles across ${warehouses.length} warehouses`}
            </CardDescription>
          </div>
          <CardAction className="flex w-full flex-wrap gap-2 @4xl/card:w-auto">
            <InputGroup className="w-full sm:w-56">
              <InputGroupInput
                placeholder="Search vehicles"
                aria-label="Search vehicles"
                value={filters.query}
                onChange={(e) => setFilter("query", e.target.value)}
              />
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
            </InputGroup>

            <Select
              items={STATUS_FILTER_ITEMS}
              value={filters.status}
              onValueChange={(val) => setFilter("status", val ?? "all")}
            >
              <SelectTrigger
                aria-label="Filter by status"
                className="flex-1 sm:flex-none"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {STATUS_FILTER_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select
              items={TYPE_FILTER_ITEMS}
              value={filters.type}
              onValueChange={(val) => setFilter("type", val ?? "all")}
            >
              <SelectTrigger
                aria-label="Filter by type"
                className="flex-1 sm:flex-none"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {TYPE_FILTER_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select
              items={WAREHOUSE_FILTER_ITEMS}
              value={filters.home}
              onValueChange={(val) => setFilter("home", val ?? "all")}
            >
              <SelectTrigger
                aria-label="Filter by warehouse"
                className="flex-1 sm:flex-none"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {WAREHOUSE_FILTER_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </CardAction>
        </CardHeader>

        <CardContent className="p-0">
          {filteredVehicles.length === 0 ? (
            <Empty className="py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Truck />
                </EmptyMedia>
                <EmptyTitle>No vehicles found</EmptyTitle>
                <EmptyDescription>
                  {hasActiveFilters
                    ? "No vehicle matches these filters. Try a different search or clear the filters."
                    : "Add your first vehicle to start tracking the fleet."}
                </EmptyDescription>
              </EmptyHeader>
              {hasActiveFilters && (
                <EmptyContent>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setFilters(EMPTY_FILTERS)}
                  >
                    Clear filters
                  </Button>
                </EmptyContent>
              )}
            </Empty>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1180px] text-sm">
                <thead className="bg-muted/40 text-muted-foreground text-xs">
                  <tr className="border-b">
                    <th className="px-4 py-2 text-start font-medium">
                      Vehicle
                    </th>
                    <th className="px-4 py-2 text-start font-medium">Plate</th>
                    <th className="px-4 py-2 text-start font-medium">
                      Driver
                    </th>
                    <th className="px-4 py-2 text-start font-medium">
                      Current assignment
                    </th>
                    <th className="px-4 py-2 text-start font-medium">Home</th>
                    <th className="w-44 px-4 py-2 text-start font-medium">
                      Load
                    </th>
                    <th className="px-4 py-2 text-end font-medium">Fuel</th>
                    <th className="px-4 py-2 text-start font-medium">
                      Mileage
                    </th>
                    <th className="px-4 py-2 text-start font-medium">
                      Status
                    </th>
                    <th className="w-12 px-4 py-2">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredVehicles.map((v) => {
                    const driver = driverById(v.driverId);
                    const next = nextStop(v);
                    const delay = delayMinutes(v);
                    const loadPct = Math.round((v.loadKg / v.capacityKg) * 100);
                    const busy = isVehicleOnRoad(v);
                    return (
                      <tr key={v.id} className="hover:bg-muted/30">
                        <td className="px-4 py-2.5">
                          <Link
                            href={`/dashboard/logistics/live-map?vehicle=${v.id}`}
                            className="font-medium whitespace-nowrap tabular-nums underline-offset-4 hover:underline"
                          >
                            {v.id}
                          </Link>
                          <p className="text-muted-foreground text-xs">
                            {v.type}
                          </p>
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap tabular-nums">
                          {v.plate}
                        </td>
                        <td className="px-4 py-2.5">
                          {driver ? (
                            <div className="flex items-center gap-2">
                              <Avatar size="sm">
                                <AvatarImage src={driver.avatar} alt="" />
                                <AvatarFallback>
                                  {generateAvatarFallback(driver.name).slice(
                                    0,
                                    2
                                  )}
                                </AvatarFallback>
                              </Avatar>
                              <span className="whitespace-nowrap">
                                {driver.name}
                              </span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">
                              Unassigned
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2.5">
                          {v.route ? (
                            <>
                              <Link
                                href={`/dashboard/logistics/shipments?id=${v.route.shipmentId}`}
                                className="tabular-nums underline-offset-4 hover:underline"
                              >
                                {v.route.shipmentId}
                              </Link>
                              <p className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
                                {next ? (
                                  <>
                                    {next.place.area}, ETA {clock(next.eta)}
                                    {delay > 0 && (
                                      <span className="text-amber-600 dark:text-amber-400">
                                        {" "}
                                        · +{delay} min
                                      </span>
                                    )}
                                  </>
                                ) : (
                                  "All stops done"
                                )}
                              </p>
                            </>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          {places[v.home].name}
                        </td>
                        <td className="px-4 py-2.5">
                          <Meter
                            value={loadPct}
                            label={`${v.id} load factor`}
                          />
                          <p className="text-muted-foreground mt-1 text-xs whitespace-nowrap tabular-nums">
                            {number.format(v.loadKg)} /{" "}
                            {number.format(v.capacityKg)} kg
                          </p>
                        </td>
                        <td
                          className={cn(
                            "px-4 py-2.5 text-end tabular-nums",
                            v.fuel < 25 && "text-rose-600 dark:text-rose-400"
                          )}
                        >
                          {v.fuel}%
                        </td>
                        <td className="px-4 py-2.5">
                          <p className="whitespace-nowrap tabular-nums">
                            {number.format(v.mileageKm)} km
                          </p>
                          <p className="text-muted-foreground text-xs whitespace-nowrap tabular-nums">
                            <MileageServiceNote vehicle={v} />
                          </p>
                        </td>
                        <td className="px-4 py-2.5">
                          <VehicleStatusLabel status={v.status} />
                        </td>
                        <td className="px-4 py-2.5 text-end">
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  aria-label={`Actions for ${v.id}`}
                                />
                              }
                            >
                              <MoreHorizontal />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem
                                nativeButton={false}
                                render={
                                  <Link
                                    href={`/dashboard/logistics/live-map?vehicle=${v.id}`}
                                  />
                                }
                              >
                                <MapPin /> Track on map
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                disabled={busy}
                                onClick={() => {
                                  setAssignVehicle(v);
                                  setAssignOpen(true);
                                }}
                              >
                                <UserRound /> Assign driver
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                disabled={busy}
                                onClick={() => {
                                  if (busy) return;
                                  const toWorkshop = v.status !== "maintenance";
                                  patchVehicle(v.id, {
                                    status: toWorkshop ? "maintenance" : "idle",
                                  });
                                  toast.success(
                                    toWorkshop
                                      ? `${v.id} sent to the workshop`
                                      : `${v.id} is back in service`
                                  );
                                }}
                              >
                                {v.status === "maintenance" ? (
                                  <CircleCheck />
                                ) : (
                                  <Wrench />
                                )}
                                {v.status === "maintenance"
                                  ? "Return to service"
                                  : "Send to workshop"}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                variant="destructive"
                                disabled={busy}
                                onClick={() => {
                                  if (busy) return;
                                  const idx = vehicles.findIndex(
                                    (item) => item.id === v.id
                                  );
                                  setVehicles((prev) =>
                                    prev.filter((item) => item.id !== v.id)
                                  );
                                  toast(`${v.id} removed from the fleet`, {
                                    duration: 8000,
                                    action: {
                                      label: "Undo",
                                      onClick: () =>
                                        setVehicles((prev) => {
                                          if (
                                            prev.some(
                                              (item) => item.id === v.id
                                            )
                                          ) {
                                            return prev;
                                          }
                                          const copy = [...prev];
                                          copy.splice(
                                            Math.min(idx, copy.length),
                                            0,
                                            v
                                          );
                                          return copy;
                                        }),
                                    },
                                  });
                                }}
                              >
                                <Trash2 /> Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <MaintenanceComplianceCard
          vehicles={vehicles}
          booked={bookedIssues}
          onBook={(issue) => {
            setBookedIssues((prev) => new Set(prev).add(issue.key));
            toast.success(
              issue.kind === "service"
                ? `Service booked for ${issue.vehicle.id}`
                : `Renewal started for ${issue.vehicle.id}`,
              {
                description:
                  issue.kind === "service"
                    ? `${places[issue.vehicle.home].name} workshop will confirm a slot.`
                    : `${
                        issue.kind === "registration"
                          ? "Registration"
                          : "Insurance"
                      } paperwork sent to the office.`,
              }
            );
          }}
        />
        <DriversCard vehicles={vehicles} />
      </div>

      <AddVehicleDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        vehicles={vehicles}
        onAdd={(v) => {
          setVehicles((prev) => [...prev, v]);
          toast.success(`${v.id} added to the fleet`, {
            description: `${v.type}, idle at ${places[v.home].name}`,
          });
        }}
      />

      <AssignDriverDialog
        key={`${assignVehicle?.id}-${assignVehicle?.driverId}`}
        open={assignOpen}
        vehicle={assignVehicle}
        vehicles={vehicles}
        onOpenChange={setAssignOpen}
        onAssign={(v, driverId) => {
          patchVehicle(v.id, { driverId });
          setAssignOpen(false);
          const drv = driverById(driverId);
          toast.success(
            drv
              ? `${drv.name} now drives ${v.id}`
              : `${v.id} is now unassigned`
          );
        }}
      />
    </div>
  );
}
