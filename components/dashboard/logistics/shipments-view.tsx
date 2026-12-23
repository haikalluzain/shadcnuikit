"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  CheckCheck,
  Copy,
  Download,
  Eye,
  MoreHorizontal,
  PackageSearch,
  Phone,
  Plus,
  Search,
  Truck,
  Undo2,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  NOW,
  clock,
  delayMinutes,
  driverById,
  nextStop,
  number,
  money,
  places,
  shipments as initialShipments,
  shipmentStatusMeta,
  vehicleById,
  vehicles,
  warehouses,
  type Shipment,
  type ShipmentService,
  type ShipmentStatus,
  type Vehicle,
} from "@/data/logistics";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FleetMap } from "@/components/dashboard/logistics/fleet-map";
import {
  Meter,
  ShipmentStatusLabel,
} from "@/components/dashboard/logistics/logistics-primitives";

const NOW_ISO = format(NOW, "yyyy-MM-dd'T'HH:mm:ss");
const TODAY_YMD = format(NOW, "yyyy-MM-dd");
const ACTIVE_STATUSES: ShipmentStatus[] = [
  "in-transit",
  "out-for-delivery",
  "exception",
];

const formatShort = (iso: string) => format(new Date(iso), "MMM d, HH:mm");
const formatEta = (iso: string) =>
  iso.startsWith(TODAY_YMD)
    ? format(new Date(iso), "HH:mm")
    : formatShort(iso);

function shipmentDelayMinutes(shipment: Shipment): number {
  if (!shipment.vehicleId || !ACTIVE_STATUSES.includes(shipment.status)) {
    return 0;
  }
  const v = vehicleById(shipment.vehicleId);
  return v ? delayMinutes(v) : 0;
}

function escapeCsvCell(value: unknown): string {
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function canCancelShipment(shipment: Shipment): boolean {
  return shipment.status !== "delivered" && shipment.status !== "returned";
}

const SERVICES = ["Same day", "Next day", "Freight"] as const;
const warehouseIds = new Set(warehouses.map((w) => w.id));
const destinations = Object.values(places).filter((p) => !warehouseIds.has(p.id));

const WAREHOUSE_ITEMS = warehouses.map((w) => ({
  value: w.id,
  label: w.name,
}));

const DESTINATION_ITEMS = destinations.map((d) => ({
  value: d.id,
  label: `${d.name}, ${d.area}`,
}));

const SERVICE_ITEMS = SERVICES.map((s) => ({
  value: s,
  label: s,
}));

const newShipmentSchema = z.object({
  client: z
    .string()
    .trim()
    .min(2, { message: "Client name must be at least 2 characters." })
    .max(60, { message: "Client name must be 60 characters or less." }),
  origin: z.string({ error: "Select an origin warehouse." }).min(1, "Select an origin warehouse."),
  destination: z.string({ error: "Select a destination." }).min(1, "Select a destination."),
  service: z.enum(SERVICES, { error: "Select a service." }),
  packages: z
    .number({ error: "Enter the number of packages." })
    .int({ message: "Use a whole number." })
    .min(1, { message: "At least 1 package." })
    .max(500, { message: "500 packages at most." }),
  weightKg: z
    .number({ error: "Enter the total weight." })
    .positive({ message: "Weight must be above 0 kg." })
    .max(18000, { message: "18,000 kg at most per shipment." }),
});

type NewShipmentValues = z.infer<typeof newShipmentSchema>;

const SERVICE_SCHEDULE: Record<
  ShipmentService,
  { pickup: string; eta: string }
> = {
  "Same day": { pickup: "2026-11-24T13:00:00", eta: "2026-11-24T18:00:00" },
  "Next day": { pickup: "2026-11-25T08:00:00", eta: "2026-11-25T14:00:00" },
  Freight: { pickup: "2026-11-25T08:00:00", eta: "2026-11-26T12:00:00" },
};

const TAB_FILTERS = [
  { value: "all", label: "All" },
  { value: "in-transit", label: "In transit" },
  { value: "out-for-delivery", label: "Out for delivery" },
  { value: "exception", label: "Exceptions" },
  { value: "scheduled", label: "Scheduled" },
  { value: "delivered", label: "Delivered" },
] as const;

type ShipmentActions = {
  onView: (id: string) => void;
  onCopy: (id: string) => void;
  onAssign: (id: string) => void;
  onDeliver: (id: string) => void;
  onCancel: (id: string) => void;
};

function AssignVehicleDialog({
  shipment,
  available,
  onOpenChange,
  onAssign,
}: {
  shipment: Shipment | null;
  available: Vehicle[];
  onOpenChange: (open: boolean) => void;
  onAssign: (shipmentId: string, vehicleId: string) => void;
}) {
  const [selectedVehicle, setSelectedVehicle] = React.useState("");

  const selectItems = React.useMemo(
    () =>
      available.map((v) => ({
        value: v.id,
        label: `${v.id} · ${v.type}, ${number.format(v.capacityKg)} kg${
          driverById(v.driverId) ? "" : ", no driver"
        }`,
      })),
    [available]
  );

  return (
    <Dialog
      open={Boolean(shipment)}
      onOpenChange={(open) => {
        if (!open) setSelectedVehicle("");
        onOpenChange(open);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign vehicle</DialogTitle>
          <DialogDescription>
            {shipment
              ? `${shipment.id} from ${places[shipment.origin].name}, ${number.format(shipment.weightKg)} kg.`
              : null}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <Label htmlFor="assign-vehicle">Idle vehicle</Label>
          <Select
            items={selectItems}
            value={selectedVehicle}
            onValueChange={(val) => setSelectedVehicle(val ?? "")}
            disabled={available.length === 0}
          >
            <SelectTrigger id="assign-vehicle" className="w-full">
              <SelectValue
                placeholder={
                  available.length ? "Select a vehicle" : "No idle vehicles"
                }
              />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                {available.map((v) => {
                  const tooSmall = Boolean(
                    shipment && shipment.weightKg > v.capacityKg
                  );
                  return (
                    <SelectItem key={v.id} value={v.id} disabled={tooSmall}>
                      {v.id} · {v.type}, {number.format(v.capacityKg)} kg
                      {driverById(v.driverId) ? "" : ", no driver"}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
          <p className="text-muted-foreground text-xs">
            Only idle vehicles with enough capacity can be selected.
          </p>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSelectedVehicle("");
              onOpenChange(false);
            }}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={!selectedVehicle || !shipment}
            onClick={() => {
              if (shipment && selectedVehicle) {
                onAssign(shipment.id, selectedVehicle);
                setSelectedVehicle("");
              }
            }}
          >
            Assign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function NewShipmentSheet({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (values: NewShipmentValues) => void;
}) {
  const form = useForm<NewShipmentValues>({
    resolver: zodResolver(newShipmentSchema),
    defaultValues: {
      client: "",
      origin: "",
      destination: "",
    },
  });

  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) form.reset();
    onOpenChange(nextOpen);
  };

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="font-semibold">New shipment</SheetTitle>
          <SheetDescription className="text-xs">
            It is added as scheduled until a vehicle is assigned.
          </SheetDescription>
        </SheetHeader>

        <form
          onSubmit={form.handleSubmit((values) => {
            onCreate(values);
            form.reset();
          })}
          className="flex min-h-0 flex-1 flex-col"
          noValidate
        >
          <FieldGroup className="flex-1 gap-4 overflow-y-auto p-4">
            <Controller
              control={form.control}
              name="client"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="shipment-client">Client</FieldLabel>
                  <Input
                    {...field}
                    id="shipment-client"
                    placeholder="Company name"
                    autoComplete="organization"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                control={form.control}
                name="origin"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="shipment-origin">
                      Origin warehouse
                    </FieldLabel>
                    <Select
                      items={WAREHOUSE_ITEMS}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="shipment-origin"
                        className="w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select warehouse" />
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
                name="destination"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="shipment-destination">
                      Destination
                    </FieldLabel>
                    <Select
                      items={DESTINATION_ITEMS}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="shipment-destination"
                        className="w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select destination" />
                      </SelectTrigger>
                      <SelectContent alignItemWithTrigger={false}>
                        <SelectGroup>
                          {DESTINATION_ITEMS.map((item) => (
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
              name="service"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="shipment-service">Service</FieldLabel>
                  <Select
                    items={SERVICE_ITEMS}
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="shipment-service"
                      className="w-full"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {SERVICE_ITEMS.map((item) => (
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

            <div className="grid gap-4 sm:grid-cols-2">
              <Controller
                control={form.control}
                name="packages"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="shipment-packages">Packages</FieldLabel>
                    <Input
                      id="shipment-packages"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      step={1}
                      placeholder="0"
                      name={field.name}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      value={Number.isFinite(field.value) ? field.value : ""}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ""
                            ? undefined
                            : e.target.valueAsNumber
                        )
                      }
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />

              <Controller
                control={form.control}
                name="weightKg"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="shipment-weight">
                      Weight (kg)
                    </FieldLabel>
                    <Input
                      id="shipment-weight"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="any"
                      placeholder="0"
                      name={field.name}
                      ref={field.ref}
                      onBlur={field.onBlur}
                      aria-invalid={fieldState.invalid}
                      value={Number.isFinite(field.value) ? field.value : ""}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ""
                            ? undefined
                            : e.target.valueAsNumber
                        )
                      }
                    />
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            </div>
          </FieldGroup>

          <SheetFooter className="mt-0 flex-row justify-end border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create shipment</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}

function ShipmentRowMenu({
  shipment,
  actions,
}: {
  shipment: Shipment;
  actions: ShipmentActions;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Actions for ${shipment.id}`}
          />
        }
      >
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => actions.onView(shipment.id)}>
          <Eye />
          View details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => actions.onCopy(shipment.id)}>
          <Copy />
          Copy tracking ID
        </DropdownMenuItem>
        {shipment.status === "scheduled" && (
          <DropdownMenuItem onClick={() => actions.onAssign(shipment.id)}>
            <Truck />
            {shipment.vehicleId ? "Change vehicle" : "Assign vehicle"}
          </DropdownMenuItem>
        )}
        {shipment.status === "out-for-delivery" && (
          <DropdownMenuItem onClick={() => actions.onDeliver(shipment.id)}>
            <CheckCheck />
            Mark delivered
          </DropdownMenuItem>
        )}
        {canCancelShipment(shipment) && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => actions.onCancel(shipment.id)}
            >
              <Undo2 />
              Cancel shipment
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SectionBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 border-b p-4 last:border-b-0">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function ShipmentDetailContent({
  shipment,
  actions,
}: {
  shipment: Shipment;
  actions: ShipmentActions;
}) {
  const origin = places[shipment.origin];
  const destination = places[shipment.destination];
  const vehicle = vehicleById(shipment.vehicleId);
  const driver = vehicle ? driverById(vehicle.driverId) : null;
  const isActive = ACTIVE_STATUSES.includes(shipment.status);
  const next = vehicle && isActive ? nextStop(vehicle) : null;
  const delay = vehicle && isActive ? delayMinutes(vehicle) : 0;
  const nextEvent = shipment.events.find((e) => !e.done);
  const pct = Math.round((vehicle?.route?.progress ?? 0) * 100);

  const summaryItems = [
    { label: "Client", value: shipment.client },
    { label: "Service", value: shipment.service },
    {
      label: "Value",
      value: shipment.value ? money.format(shipment.value) : "Not declared",
    },
    { label: "Packages", value: number.format(shipment.packages) },
    { label: "Weight", value: `${number.format(shipment.weightKg)} kg` },
    {
      label: shipment.status === "delivered" ? "Delivered" : "ETA",
      value: formatShort(shipment.eta),
    },
  ];

  return (
    <>
      <SheetHeader className="border-b pe-12">
        <SheetTitle className="font-semibold tabular-nums">
          {shipment.id}
        </SheetTitle>
        <SheetDescription render={<div />}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <ShipmentStatusLabel status={shipment.status} />
            <span>Created {formatShort(shipment.created)}</span>
          </div>
        </SheetDescription>
      </SheetHeader>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <SectionBlock title="Summary">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
            {summaryItems.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-muted-foreground text-xs">{item.label}</dt>
                <dd className="truncate tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="bg-muted/40 flex items-center gap-3 rounded-lg border p-3">
            <div className="min-w-0 flex-1">
              <p className="text-muted-foreground text-xs">From</p>
              <p className="truncate font-medium">{origin.name}</p>
              <p className="text-muted-foreground truncate text-xs">
                {origin.area}
              </p>
            </div>
            <ArrowRight className="text-muted-foreground size-4 shrink-0" />
            <div className="min-w-0 flex-1 text-end">
              <p className="text-muted-foreground text-xs">To</p>
              <p className="truncate font-medium">{destination.name}</p>
              <p className="text-muted-foreground truncate text-xs">
                {destination.area}
              </p>
            </div>
          </div>
        </SectionBlock>

        {!vehicle && shipment.status === "scheduled" && (
          <SectionBlock title="Vehicle">
            <p className="text-muted-foreground text-xs">
              No vehicle assigned yet.
              {nextEvent
                ? ` ${nextEvent.title} is planned for ${formatShort(nextEvent.at)}.`
                : ""}
            </p>
          </SectionBlock>
        )}

        {vehicle && (
          <SectionBlock title="Vehicle">
            <div className="flex items-center gap-3">
              <Avatar className="size-9">
                {driver && <AvatarImage src={driver.avatar} alt={driver.name} />}
                <AvatarFallback>
                  {driver ? (
                    driver.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")
                  ) : (
                    <Truck />
                  )}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">
                  {driver?.name ?? "No driver assigned"}
                </p>
                {driver ? (
                  <a
                    href={`tel:${driver.phone.replace(/[^\d+]/g, "")}`}
                    className="text-muted-foreground text-xs tabular-nums underline-offset-4 hover:underline"
                  >
                    {driver.phone}
                  </a>
                ) : (
                  <p className="text-muted-foreground text-xs">
                    Assign a driver from Fleet
                  </p>
                )}
              </div>
              {driver && (
                <Button
                  variant="outline"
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
              )}
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
              <div>
                <dt className="text-muted-foreground text-xs">Vehicle</dt>
                <dd>
                  {vehicle.id}{" "}
                  <span className="text-muted-foreground">
                    · {vehicle.type}
                  </span>
                </dd>
                <dd className="text-muted-foreground text-xs">
                  {vehicle.plate}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">Next stop</dt>
                {next ? (
                  <>
                    <dd className="truncate">{next.place.area}</dd>
                    <dd className="text-muted-foreground text-xs tabular-nums">
                      ETA {clock(next.eta)}
                      {delay > 0 && (
                        <span className="text-amber-600 dark:text-amber-400">
                          {" "}
                          · +{delay} min
                        </span>
                      )}
                    </dd>
                  </>
                ) : (
                  <dd className="text-muted-foreground">
                    {nextEvent
                      ? `${nextEvent.title} ${formatEta(nextEvent.at)}`
                      : "None"}
                  </dd>
                )}
              </div>
            </dl>

            {vehicle.route && isActive && (
              <div className="flex items-center gap-2">
                <Meter value={pct} label={`${vehicle.id} route progress`} />
                <span className="text-muted-foreground w-9 text-end text-xs tabular-nums">
                  {pct}%
                </span>
              </div>
            )}

            {vehicle.route && (
              <FleetMap
                vehicles={[vehicle]}
                selectedId={vehicle.id}
                showAllRoutes={false}
                focusSelected
                className="h-56 rounded-lg border"
              />
            )}
          </SectionBlock>
        )}

        <SectionBlock title="Timeline">
          <ol className="relative">
            {shipment.events.map((ev, idx) => {
              const isLast = idx === shipment.events.length - 1;
              const nextDone = shipment.events[idx + 1]?.done;
              return (
                <li
                  key={`${ev.at}-${ev.title}`}
                  className="relative flex gap-3 pb-4 last:pb-0"
                >
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-4 bottom-0 left-[5px] w-px",
                        ev.done && nextDone ? "bg-foreground/30" : "bg-border"
                      )}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative mt-1 size-[11px] shrink-0 rounded-full border-2",
                      ev.done
                        ? "border-foreground bg-foreground"
                        : "border-border bg-background"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p
                        className={cn(
                          "font-medium",
                          !ev.done && "text-muted-foreground"
                        )}
                      >
                        {ev.title}
                      </p>
                      <time
                        dateTime={ev.at}
                        className="text-muted-foreground shrink-0 text-xs tabular-nums"
                      >
                        {formatShort(ev.at)}
                      </time>
                    </div>
                    <p className="text-muted-foreground text-xs">
                      {ev.detail}
                      {!ev.done && " · Planned"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </SectionBlock>
      </div>

      <SheetFooter className="mt-0 flex-row flex-wrap border-t">
        <Button
          type="button"
          variant="outline"
          onClick={() => actions.onCopy(shipment.id)}
        >
          <Copy />
          Copy ID
        </Button>
        {canCancelShipment(shipment) && (
          <Button
            type="button"
            variant="outline"
            onClick={() => actions.onCancel(shipment.id)}
          >
            <Undo2 />
            Cancel
          </Button>
        )}
        <div className="ms-auto flex gap-2">
          {shipment.status === "scheduled" && (
            <Button
              type="button"
              onClick={() => actions.onAssign(shipment.id)}
            >
              <Truck />
              {shipment.vehicleId ? "Change vehicle" : "Assign vehicle"}
            </Button>
          )}
          {shipment.status === "out-for-delivery" && (
            <Button
              type="button"
              onClick={() => actions.onDeliver(shipment.id)}
            >
              <CheckCheck />
              Mark delivered
            </Button>
          )}
        </div>
      </SheetFooter>
    </>
  );
}

export function ShipmentsView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [rows, setRows] = React.useState<Shipment[]>(initialShipments);
  const [statusTab, setStatusTab] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [sortDir, setSortDir] = React.useState<"asc" | "desc" | null>(null);
  const [detailId, setDetailId] = React.useState<string | null>(() =>
    searchParams.get("id")
  );
  const [detailOpen, setDetailOpen] = React.useState(() =>
    Boolean(searchParams.get("id"))
  );
  const [createOpen, setCreateOpen] = React.useState(
    () => searchParams.get("new") === "1"
  );
  const [assignId, setAssignId] = React.useState<string | null>(null);

  const updateParams = React.useCallback(
    (updates: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [k, v] of Object.entries(updates)) {
        if (v === null) next.delete(k);
        else next.set(k, v);
      }
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const updateRow = (id: string, fn: (item: Shipment) => Shipment) =>
    setRows((prev) => prev.map((s) => (s.id === id ? fn(s) : s)));

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { all: rows.length };
    for (const r of rows) {
      map[r.status] = (map[r.status] ?? 0) + 1;
    }
    return map;
  }, [rows]);

  const filteredRows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = rows.filter((s) => {
      if (statusTab !== "all" && s.status !== statusTab) return false;
      if (!q) return true;
      const origin = places[s.origin];
      const dest = places[s.destination];
      return [s.id, s.client, origin.name, origin.area, dest.name, dest.area]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    if (!sortDir) return list;
    const mul = sortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => a.eta.localeCompare(b.eta) * mul);
  }, [rows, query, sortDir, statusTab]);

  const availableVehicles = React.useMemo(
    () =>
      vehicles.filter(
        (v) =>
          v.status === "idle" &&
          !rows.some(
            (s) =>
              s.vehicleId === v.id && s.id !== assignId && canCancelShipment(s)
          )
      ),
    [rows, assignId]
  );

  const activeDetail = detailId
    ? rows.find((s) => s.id === detailId) ?? null
    : null;
  const assignShipment = assignId
    ? rows.find((s) => s.id === assignId) ?? null
    : null;

  const actions: ShipmentActions = {
    onView: (id) => {
      setDetailId(id);
      setDetailOpen(true);
      updateParams({ id });
    },
    onCopy: (id) => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(id).then(
          () => toast.success("Tracking ID copied", { description: id }),
          () => toast.error("Could not copy the tracking ID")
        );
      } else {
        toast.error("Clipboard is not available in this browser");
      }
    },
    onAssign: (id) => setAssignId(id),
    onDeliver: (id) => {
      updateRow(id, (s) => ({
        ...s,
        status: "delivered",
        eta: NOW_ISO,
        events: [
          ...s.events.filter((e) => e.done),
          {
            at: NOW_ISO,
            title: "Delivered",
            detail: "Marked delivered by dispatch",
            done: true,
          },
        ].sort((a, b) => a.at.localeCompare(b.at)),
      }));
      toast.success(`${id} marked as delivered`);
    },
    onCancel: (id) => {
      const prev = rows.find((s) => s.id === id);
      if (!prev) return;
      updateRow(id, (s) => ({
        ...s,
        status: "returned",
        events: [
          ...s.events.filter((e) => e.done),
          {
            at: NOW_ISO,
            title: "Cancelled",
            detail: `Returning to ${places[s.origin].name}`,
            done: true,
          },
        ].sort((a, b) => a.at.localeCompare(b.at)),
      }));
      toast(`${id} cancelled`, {
        description: "The shipment is returning to origin.",
        duration: 8000,
        action: {
          label: "Undo",
          onClick: () => {
            updateRow(id, () => prev);
            toast.success(`${id} restored`);
          },
        },
      });
    },
  };

  const handleExportCsv = () => {
    if (!filteredRows.length) {
      toast.error("No shipments to export");
      return;
    }
    const headers = [
      "Shipment",
      "Client",
      "Origin",
      "Destination",
      "Vehicle",
      "Driver",
      "Service",
      "Packages",
      "Weight (kg)",
      "Value (USD)",
      "Created",
      "ETA",
      "Delay (min)",
      "Status",
    ];
    const body = filteredRows.map((s) => {
      const v = vehicleById(s.vehicleId);
      const d = v ? driverById(v.driverId) : null;
      return [
        s.id,
        s.client,
        `${places[s.origin].name}, ${places[s.origin].area}`,
        `${places[s.destination].name}, ${places[s.destination].area}`,
        v?.id ?? "",
        d?.name ?? "",
        s.service,
        s.packages,
        s.weightKg,
        s.value,
        s.created,
        s.eta,
        shipmentDelayMinutes(s),
        shipmentStatusMeta[s.status].label,
      ]
        .map(escapeCsvCell)
        .join(",");
    });
    const csv = [headers.map(escapeCsvCell).join(","), ...body].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shipments-${statusTab}-2026-11-24.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${number.format(filteredRows.length)} shipments`);
  };

  const scheduled = rows.filter((s) => s.status === "scheduled");
  const inTransit = rows.filter((s) => s.status === "in-transit");
  const outForDelivery = rows.filter((s) => s.status === "out-for-delivery");
  const deliveredCount = rows.filter((s) => s.status === "delivered").length;
  const exceptionCount = rows.filter((s) => s.status === "exception").length;
  const awaitingVehicleCount = scheduled.filter((s) => !s.vehicleId).length;
  const inTransitPackages = inTransit.reduce((sum, s) => sum + s.packages, 0);
  const inTransitLateCount = inTransit.filter(
    (s) => shipmentDelayMinutes(s) > 0
  ).length;
  const nextOut = [...outForDelivery].sort((a, b) =>
    a.eta.localeCompare(b.eta)
  )[0];

  const kpiCards = [
    {
      label: "Total shipments",
      value: rows.length,
      note: `${number.format(deliveredCount)} delivered, ${number.format(exceptionCount)} exceptions`,
    },
    {
      label: "Scheduled",
      value: scheduled.length,
      note: awaitingVehicleCount
        ? `${number.format(awaitingVehicleCount)} awaiting a vehicle`
        : "All vehicles assigned",
    },
    {
      label: "In transit",
      value: inTransit.length,
      note: inTransitLateCount
        ? `${number.format(inTransitLateCount)} running late`
        : `${number.format(inTransitPackages)} packages on board`,
    },
    {
      label: "Out for delivery",
      value: outForDelivery.length,
      note: nextOut
        ? `Next completes at ${formatEta(nextOut.eta)}`
        : "Nothing on the last mile",
    },
  ];

  const SortIcon =
    sortDir === "asc" ? ArrowUp : sortDir === "desc" ? ArrowDown : ArrowUpDown;
  const nextSort =
    sortDir === "asc" ? "desc" : sortDir === "desc" ? null : "asc";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Shipments</h1>
          <p className="text-muted-foreground text-sm">
            Track every order from pickup to proof of delivery.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={handleExportCsv}>
            <Download /> Export CSV
          </Button>
          <Button type="button" onClick={() => setCreateOpen(true)}>
            <Plus /> New shipment
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden py-0">
        <div className="bg-border grid grid-cols-2 gap-px lg:grid-cols-4">
          {kpiCards.map((item) => (
            <div key={item.label} className="bg-card space-y-1 p-4">
              <p className="text-muted-foreground text-xs">{item.label}</p>
              <p className="font-display text-2xl tabular-nums">
                {number.format(item.value)}
              </p>
              <p className="text-muted-foreground truncate text-xs">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="gap-0 pb-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <CardTitle className="sr-only">Shipment list</CardTitle>
          <div className="no-scrollbar -mx-1 max-w-full overflow-x-auto overflow-y-hidden px-1 py-0.5">
            <Tabs value={statusTab} onValueChange={setStatusTab}>
              <TabsList>
                {TAB_FILTERS.map((t) => (
                  <TabsTrigger key={t.value} value={t.value}>
                    {t.label}
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {number.format(counts[t.value] ?? 0)}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <InputGroup className="w-full sm:w-64">
            <InputGroupInput
              type="search"
              placeholder="Search ID, client or area"
              aria-label="Search shipments"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
        </CardHeader>

        <CardContent className="p-0">
          {filteredRows.length === 0 ? (
            <Empty className="border-t py-10">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <PackageSearch />
                </EmptyMedia>
                <EmptyTitle>No shipments found</EmptyTitle>
                <EmptyDescription>
                  Try another tab or clear the search.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <div className="overflow-x-auto border-t">
              <table className="w-full min-w-[960px] text-sm">
                <thead className="bg-muted/40 text-muted-foreground text-xs">
                  <tr className="border-b">
                    <th className="px-4 py-2 text-start font-medium">
                      Shipment
                    </th>
                    <th className="px-4 py-2 text-start font-medium">Route</th>
                    <th className="px-4 py-2 text-start font-medium">
                      Vehicle
                    </th>
                    <th className="px-4 py-2 text-start font-medium">
                      Service
                    </th>
                    <th className="px-4 py-2 text-start font-medium">
                      Packages / weight
                    </th>
                    <th
                      className="px-4 py-1 text-start font-medium"
                      aria-sort={
                        sortDir === "asc"
                          ? "ascending"
                          : sortDir === "desc"
                            ? "descending"
                            : "none"
                      }
                    >
                      <button
                        type="button"
                        onClick={() => setSortDir(nextSort)}
                        className="hover:text-foreground focus-visible:ring-ring/50 -mx-1 inline-flex items-center gap-1 rounded px-1 py-1 outline-none focus-visible:ring-2"
                      >
                        ETA <SortIcon className="size-3" />
                      </button>
                    </th>
                    <th className="px-4 py-2 text-start font-medium">Status</th>
                    <th className="w-12 px-2 py-2">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredRows.map((s) => {
                    const v = vehicleById(s.vehicleId);
                    const d = v ? driverById(v.driverId) : null;
                    const delay = shipmentDelayMinutes(s);
                    return (
                      <tr key={s.id} className="hover:bg-muted/30">
                        <td className="px-4 py-2.5">
                          <button
                            type="button"
                            onClick={() => actions.onView(s.id)}
                            className="font-medium whitespace-nowrap tabular-nums underline-offset-4 hover:underline"
                          >
                            {s.id}
                          </button>
                          <p className="text-muted-foreground text-xs">
                            {s.client}
                          </p>
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="whitespace-nowrap">
                            {places[s.origin].name}{" "}
                            <span className="text-muted-foreground">to</span>{" "}
                            {places[s.destination].area}
                          </span>
                        </td>
                        <td className="px-4 py-2.5">
                          {v ? (
                            <>
                              <p className="font-medium">{v.id}</p>
                              <p className="text-muted-foreground text-xs">
                                {d?.name ?? "No driver yet"}
                              </p>
                            </>
                          ) : (
                            <span className="text-muted-foreground">
                              Unassigned
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          {s.service}
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap tabular-nums">
                          {number.format(s.packages)}
                          <span className="text-muted-foreground">
                            {" "}
                            · {number.format(s.weightKg)} kg
                          </span>
                        </td>
                        <td className="px-4 py-2.5 whitespace-nowrap tabular-nums">
                          {formatEta(s.eta)}
                          {delay > 0 && (
                            <p className="text-xs text-amber-600 dark:text-amber-400">
                              +{delay} min
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-2.5">
                          <ShipmentStatusLabel status={s.status} />
                        </td>
                        <td className="px-2 py-1.5 text-end">
                          <ShipmentRowMenu shipment={s} actions={actions} />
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

      <Sheet
        open={detailOpen}
        onOpenChange={(open) => {
          setDetailOpen(open);
          if (!open) updateParams({ id: null });
        }}
      >
        <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-lg">
          {activeDetail ? (
            <ShipmentDetailContent shipment={activeDetail} actions={actions} />
          ) : (
            <SheetHeader>
              <SheetTitle>Shipment</SheetTitle>
              <SheetDescription>
                This shipment could not be found.
              </SheetDescription>
            </SheetHeader>
          )}
        </SheetContent>
      </Sheet>

      <NewShipmentSheet
        open={createOpen}
        onOpenChange={(open) => {
          setCreateOpen(open);
          if (!open && searchParams.get("new")) {
            updateParams({ new: null });
          }
        }}
        onCreate={(values) => {
          const maxNum = rows.reduce(
            (max, s) => Math.max(max, Number(s.id.slice(-5)) || 0),
            855
          );
          const id = `SHP-2026-${String(maxNum + 1).padStart(5, "0")}`;
          const sched = SERVICE_SCHEDULE[values.service];
          const created: Shipment = {
            id,
            client: values.client,
            origin: values.origin,
            destination: values.destination,
            vehicleId: null,
            status: "scheduled",
            packages: values.packages,
            weightKg: values.weightKg,
            value: 0,
            service: values.service,
            created: NOW_ISO,
            eta: sched.eta,
            events: [
              {
                at: NOW_ISO,
                title: "Order received",
                detail: "Created from the dashboard",
                done: true,
              },
              {
                at: sched.pickup,
                title: "Pickup",
                detail: places[values.origin].name,
                done: false,
              },
            ],
          };
          setRows((prev) => [created, ...prev]);
          setCreateOpen(false);
          updateParams({ new: null });
          toast.success(`${id} created`, {
            description: `${values.client}, ${places[values.origin].area} to ${places[values.destination].area}`,
          });
        }}
      />

      <AssignVehicleDialog
        shipment={assignShipment}
        available={availableVehicles}
        onOpenChange={(open) => {
          if (!open) setAssignId(null);
        }}
        onAssign={(shipmentId, vehicleId) => {
          const v = vehicleById(vehicleId);
          if (!v) return;
          updateRow(shipmentId, (s) => ({
            ...s,
            vehicleId,
            events: [
              ...s.events,
              {
                at: NOW_ISO,
                title: "Vehicle assigned",
                detail: `${v.id}, ${v.type}`,
                done: true,
              },
            ].sort((a, b) => a.at.localeCompare(b.at)),
          }));
          setAssignId(null);
          toast.success(`${vehicleId} assigned to ${shipmentId}`);
        }}
      />
    </div>
  );
}
