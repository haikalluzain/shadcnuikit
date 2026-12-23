"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import {
  clock,
  delayMinutes,
  driverById,
  generateAvatarFallback,
  nextStop,
  places,
  remainingKm,
  vehicleStatusMeta,
  vehicles,
  type Vehicle,
  type VehicleStatus,
} from "@/data/logistics";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FleetMap } from "@/components/dashboard/logistics/fleet-map";
import {
  DotLabel,
  Meter,
  VehicleStatusLabel,
} from "@/components/dashboard/logistics/logistics-primitives";

function VehicleOverlayCard({
  vehicle,
  onClose,
}: {
  vehicle: Vehicle;
  onClose: () => void;
}) {
  const driver = driverById(vehicle.driverId);
  const stop = nextStop(vehicle);
  const delay = delayMinutes(vehicle);
  const stops = vehicle.route?.stops ?? [];
  const doneCount = stops.filter((s) => s.done).length;
  const focusStop = stop ?? stops[stops.length - 1];

  return (
    <div className="bg-background/95 absolute top-2 left-2 z-20 w-[calc(100%-1rem)] max-w-72 space-y-3 rounded-lg border p-3 shadow-md backdrop-blur">
      <div className="flex items-start justify-between gap-2">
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

      {driver && (
        <div className="flex items-center gap-2">
          <Avatar className="size-6">
            <AvatarImage src={driver.avatar} alt="" />
            <AvatarFallback className="text-[10px]">
              {generateAvatarFallback(driver.name)}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm">{driver.name}</span>
        </div>
      )}

      {vehicle.route ? (
        <>
          <dl className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <dt className="text-muted-foreground">
                {stop ? "Next stop" : "Finished at"}
              </dt>
              <dd className="truncate font-medium">
                {focusStop?.place.area ?? "-"}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">
                {stop ? "ETA" : "Arrived"}
              </dt>
              <dd className="font-medium tabular-nums">
                {focusStop ? clock(focusStop.eta) : "-"}
                {delay > 0 && (
                  <span className="ms-1 text-amber-600 dark:text-amber-400">
                    +{delay} min
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Stops</dt>
              <dd className="font-medium tabular-nums">
                {doneCount} of {stops.length}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Remaining</dt>
              <dd className="font-medium tabular-nums">
                {remainingKm(vehicle)} km
              </dd>
            </div>
          </dl>
          <Meter
            value={vehicle.route.progress * 100}
            label={`${vehicle.id} route progress`}
          />
        </>
      ) : (
        <p className="text-muted-foreground text-xs">
          {vehicle.status === "maintenance"
            ? `In the workshop at ${places[vehicle.home].name}.`
            : `Parked at ${places[vehicle.home].name}, no route assigned.`}
        </p>
      )}
    </div>
  );
}

export function FleetMapCard() {
  const [selectedId, setSelectedId] = React.useState<string | null>("TRK-208");
  const selected = vehicles.find((v) => v.id === selectedId) ?? null;

  const statusCounts = (Object.keys(vehicleStatusMeta) as VehicleStatus[])
    .map((status) => ({
      status,
      count: vehicles.filter((v) => v.status === status).length,
    }))
    .filter((item) => item.count > 0);

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="border-b py-4">
        <CardTitle>Live fleet</CardTitle>
        <CardDescription>New York metro · updated 10:00</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <Link
                href={`/dashboard/logistics/live-map${
                  selectedId ? `?vehicle=${selectedId}` : ""
                }`}
              />
            }
          >
            Open live map <ArrowUpRight />
          </Button>
        </CardAction>
      </CardHeader>

      <FleetMap
        vehicles={vehicles}
        selectedId={selectedId}
        onSelect={setSelectedId}
        className="min-h-[420px] flex-1"
      >
        {selected && (
          <VehicleOverlayCard
            vehicle={selected}
            onClose={() => setSelectedId(null)}
          />
        )}
        <div className="bg-background/90 absolute bottom-2 left-2 z-20 flex flex-wrap gap-x-3 gap-y-1 rounded-md border px-2.5 py-1.5 shadow-xs backdrop-blur">
          {statusCounts.map((item) => (
            <DotLabel key={item.status} dot={vehicleStatusMeta[item.status].dot}>
              {vehicleStatusMeta[item.status].label}
              <span className="text-foreground font-medium tabular-nums">
                {item.count}
              </span>
            </DotLabel>
          ))}
        </div>
      </FleetMap>
    </Card>
  );
}
