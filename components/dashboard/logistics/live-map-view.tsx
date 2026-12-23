"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Check, MessageSquare, Phone, Search, X } from "lucide-react";
import {
  clock,
  delayMinutes,
  driverById,
  generateAvatarFallback,
  nextStop,
  number,
  places,
  remainingKm,
  shipmentById,
  vehicleStatusMeta,
  vehicles,
  type Vehicle,
  type VehicleStatus,
} from "@/data/logistics";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FleetMap } from "@/components/dashboard/logistics/fleet-map";
import {
  Meter,
  VehicleStatusLabel,
} from "@/components/dashboard/logistics/logistics-primitives";

const FILTERS = [
  { value: "all", label: "All", match: () => true },
  {
    value: "moving",
    label: "On route",
    match: (v: Vehicle) => v.status === "on-route",
  },
  {
    value: "late",
    label: "Delayed",
    match: (v: Vehicle) => v.status === "delayed",
  },
  {
    value: "parked",
    label: "Parked",
    match: (v: Vehicle) => !["on-route", "delayed"].includes(v.status),
  },
] as const;

const LEGEND_STATUSES: VehicleStatus[] = [
  "on-route",
  "delayed",
  "completed",
  "idle",
  "maintenance",
];

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
}

function VehicleListItem({
  vehicle,
  active,
  onSelect,
}: {
  vehicle: Vehicle;
  active: boolean;
  onSelect: () => void;
}) {
  const driver = driverById(vehicle.driverId);
  const stop = nextStop(vehicle);
  const delay = delayMinutes(vehicle);
  const stops = vehicle.route?.stops ?? [];
  const lastStop = stops[stops.length - 1];

  const subLabel = stop
    ? `Next: ${stop.place.area}`
    : vehicle.status === "completed"
      ? `Completed ${Math.max(0, stops.length - 1)} stops`
      : `At ${places[vehicle.home].name}`;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        "focus-visible:ring-ring/50 flex w-full items-start gap-3 px-4 py-3 text-start transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-inset",
        active ? "bg-muted" : "hover:bg-muted/50"
      )}
    >
      <span
        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
        style={{ backgroundColor: vehicleStatusMeta[vehicle.status].color }}
        aria-hidden="true"
      >
        {vehicle.id.split("-")[0]}
      </span>
      <span className="min-w-0 flex-1 space-y-0.5">
        <span className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium">{vehicle.id}</span>
          <VehicleStatusLabel status={vehicle.status} />
        </span>
        <span className="text-muted-foreground block truncate text-xs">
          {driver?.name ?? "Unassigned"} · {subLabel}
        </span>
        {vehicle.route && (
          <span className="text-muted-foreground flex items-center justify-between text-xs tabular-nums">
            <span>
              {stop
                ? `ETA ${clock(stop.eta)}`
                : lastStop
                  ? `Done ${clock(lastStop.eta)}`
                  : "-"}
              {delay > 0 && (
                <span className="text-amber-600 dark:text-amber-400">
                  {" "}
                  · +{delay} min
                </span>
              )}
            </span>
            <span>{Math.round(vehicle.route.progress * 100)}%</span>
          </span>
        )}
      </span>
    </button>
  );
}

function VehicleDetailPanel({
  vehicle,
  onClose,
}: {
  vehicle: Vehicle;
  onClose: () => void;
}) {
  const driver = driverById(vehicle.driverId);
  const stop = nextStop(vehicle);
  const delay = delayMinutes(vehicle);
  const shipment = vehicle.route
    ? shipmentById(vehicle.route.shipmentId)
    : undefined;
  const stops = vehicle.route?.stops ?? [];
  const focusStop = stop ?? stops[stops.length - 1];

  return (
    <Card className="bg-background/95 flex h-full max-h-full flex-col gap-0 overflow-hidden py-0 shadow-lg backdrop-blur">
      <div className="flex items-start justify-between gap-2 border-b p-4">
        <div>
          <p className="text-sm font-semibold">{vehicle.id}</p>
          <p className="text-muted-foreground text-xs">
            {vehicle.type} · {vehicle.plate}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <VehicleStatusLabel status={vehicle.status} />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close vehicle details"
            onClick={onClose}
          >
            <X />
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
        {driver ? (
          <div className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src={driver.avatar} alt="" />
              <AvatarFallback className="text-xs">
                {generateAvatarFallback(driver.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{driver.name}</p>
              <p className="text-muted-foreground text-xs">
                Driver · {driver.rating.toFixed(1)} rating
              </p>
            </div>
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
            <Button
              variant="outline"
              size="icon"
              nativeButton={false}
              render={
                <Link
                  href="/dashboard/apps/chat"
                  aria-label={`Message ${driver.name}`}
                />
              }
            >
              <MessageSquare />
            </Button>
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">No driver assigned.</p>
        )}

        {vehicle.route ? (
          <>
            <dl className="bg-border grid grid-cols-2 gap-px overflow-hidden rounded-lg border text-xs">
              {[
                {
                  k: stop ? "Next stop" : "Finished",
                  v: focusStop?.place.area ?? "-",
                },
                {
                  k: stop ? "ETA" : "Arrived",
                  v: (
                    <>
                      {focusStop ? clock(focusStop.eta) : "-"}
                      {delay > 0 && (
                        <span className="text-amber-600 dark:text-amber-400">
                          {" "}
                          +{delay} min
                        </span>
                      )}
                    </>
                  ),
                },
                { k: "Remaining", v: `${remainingKm(vehicle)} km` },
                { k: "Speed", v: `${vehicle.speedKmh} km/h` },
              ].map((cell) => (
                <div key={cell.k} className="bg-background p-2.5">
                  <dt className="text-muted-foreground">{cell.k}</dt>
                  <dd className="truncate font-medium tabular-nums">
                    {cell.v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Route progress</span>
                <span className="tabular-nums">
                  {Math.round(vehicle.route.progress * 100)}% of{" "}
                  {vehicle.route.km} km
                </span>
              </div>
              <Meter
                value={vehicle.route.progress * 100}
                label="Route progress"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium">Stops</p>
              <ol className="relative space-y-3 ps-6">
                <span
                  aria-hidden="true"
                  className="bg-border absolute top-1.5 bottom-1.5 left-[7px] w-px"
                />
                {stops.map((item, idx) => {
                  const isCurrent = item === stop;
                  const diff = item.eta - item.planned;
                  return (
                    <li
                      key={`${item.place.id}-${idx}`}
                      className="relative"
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 -left-6 flex size-[15px] items-center justify-center rounded-full border-2",
                          item.done
                            ? "border-primary bg-primary text-primary-foreground"
                            : isCurrent
                              ? "border-primary bg-background"
                              : "bg-background"
                        )}
                      >
                        {item.done && (
                          <Check className="size-2.5" strokeWidth={3} />
                        )}
                      </span>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p
                            className={cn(
                              "truncate text-sm",
                              isCurrent && "font-medium"
                            )}
                          >
                            {idx === 0 ? item.place.name : item.place.area}
                          </p>
                          <p className="text-muted-foreground truncate text-xs">
                            {idx === 0
                              ? "Departure"
                              : `${item.place.name} · ${item.packages} packages`}
                          </p>
                        </div>
                        <div className="shrink-0 text-end text-xs tabular-nums">
                          <p
                            className={cn(
                              diff > 5 && "text-amber-600 dark:text-amber-400"
                            )}
                          >
                            {clock(item.eta)}
                          </p>
                          {diff > 5 && (
                            <p className="text-muted-foreground line-through">
                              {clock(item.planned)}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </>
        ) : (
          <p className="text-muted-foreground text-sm">
            {vehicle.status === "maintenance"
              ? `In the workshop at ${places[vehicle.home].name}. No route today.`
              : `Parked at ${places[vehicle.home].name}. No route today.`}
          </p>
        )}

        <div className="space-y-2 border-t pt-4">
          <p className="text-xs font-medium">Vehicle</p>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Load</span>
              <span className="tabular-nums">
                {number.format(vehicle.loadKg)} /{" "}
                {number.format(vehicle.capacityKg)} kg
              </span>
            </div>
            <Meter
              value={(vehicle.loadKg / vehicle.capacityKg) * 100}
              label="Load"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Fuel</span>
              <span className="tabular-nums">{vehicle.fuel}%</span>
            </div>
            <Meter
              value={vehicle.fuel}
              label="Fuel"
              barClassName={vehicle.fuel < 45 ? "bg-amber-500" : undefined}
            />
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Engine temperature</span>
            <span
              className={cn(
                "tabular-nums",
                vehicle.engineTempC >= 95 &&
                  "text-rose-600 dark:text-rose-400"
              )}
            >
              {vehicle.engineTempC} °C
            </span>
          </div>
        </div>
      </div>

      {shipment && (
        <div className="border-t p-4">
          <Button
            variant="outline"
            className="w-full"
            nativeButton={false}
            render={
              <Link
                href={`/dashboard/logistics/shipments?id=${shipment.id}`}
              />
            }
          >
            View shipment {shipment.id}
          </Button>
        </div>
      )}
    </Card>
  );
}

export function LiveMapView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const vehicleParam = searchParams.get("vehicle");
  const selectedId = vehicles.some((v) => v.id === vehicleParam)
    ? vehicleParam
    : null;

  const [tab, setTab] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const setSelectedId = (id: string | null) => {
    const next = new URLSearchParams(searchParams.toString());
    if (id) next.set("vehicle", id);
    else next.delete("vehicle");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const q = query.trim().toLowerCase();
  const activeFilter = FILTERS.find((f) => f.value === tab) ?? FILTERS[0];
  const filteredVehicles = vehicles
    .filter((v) => activeFilter.match(v))
    .filter((v) => {
      if (!q) return true;
      const driverName = driverById(v.driverId)?.name ?? "";
      const area = nextStop(v)?.place.area ?? "";
      return [v.id, v.plate, driverName, area].some((val) =>
        val.toLowerCase().includes(q)
      );
    });

  const selectedVehicle = vehicles.find((v) => v.id === selectedId) ?? null;

  return (
    <div className="grid gap-4 lg:h-(--content-full-height) lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
      <Card className="min-h-0 gap-0 overflow-hidden py-0 max-lg:max-h-[420px]">
        <div className="space-y-3 border-b p-4">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Live map</h1>
            <p className="text-muted-foreground text-sm">
              Updated 10:00 · New York metro
            </p>
          </div>

          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="w-full">
              {FILTERS.map((item) => (
                <TabsTrigger key={item.value} value={item.value}>
                  {item.label}{" "}
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {vehicles.filter(item.match).length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <InputGroup>
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Search vehicles"
              placeholder="Vehicle, driver or stop..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-xs"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X />
                </InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {filteredVehicles.length === 0 ? (
            <Empty className="py-10">
              <EmptyHeader>
                <EmptyTitle>No vehicles</EmptyTitle>
                <EmptyDescription>
                  Try another filter or search.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <ul className="divide-y">
              {filteredVehicles.map((v) => (
                <li key={v.id}>
                  <VehicleListItem
                    vehicle={v}
                    active={v.id === selectedId}
                    onSelect={() => setSelectedId(v.id)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>

      <div className="flex min-h-0 flex-col gap-4">
        <Card className="relative min-h-[420px] flex-1 overflow-hidden py-0">
          <FleetMap
            vehicles={vehicles}
            selectedId={selectedId}
            onSelect={setSelectedId}
            focusSelected
            focusPadding={
              isDesktop
                ? { top: 48, right: 376, bottom: 56, left: 48 }
                : { top: 40, right: 40, bottom: 48, left: 40 }
            }
            className="absolute inset-0"
          >
            <div className="bg-background/90 absolute bottom-2 left-2 z-20 flex flex-wrap gap-x-3 gap-y-1 rounded-md border px-2.5 py-1.5 shadow-xs backdrop-blur">
              {LEGEND_STATUSES.map((status) => (
                <span
                  key={status}
                  className="text-muted-foreground inline-flex items-center gap-1.5 text-xs"
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      vehicleStatusMeta[status].dot
                    )}
                  />
                  {vehicleStatusMeta[status].label}
                </span>
              ))}
            </div>
          </FleetMap>

          {selectedVehicle && (
            <div className="absolute top-2 right-2 bottom-12 z-20 hidden w-80 lg:block">
              <VehicleDetailPanel
                vehicle={selectedVehicle}
                onClose={() => setSelectedId(null)}
              />
            </div>
          )}
        </Card>

        {selectedVehicle && (
          <div className="lg:hidden">
            <VehicleDetailPanel
              vehicle={selectedVehicle}
              onClose={() => setSelectedId(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
