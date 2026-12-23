"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock, Plus } from "lucide-react";
import {
  appointmentsSeed,
  clock,
  delayMinutes,
  deliveryTrend,
  driverById,
  nextStop,
  number,
  places,
  remainingPackagesOnBoard,
  shipments,
  vehicleById,
  vehicleStatusMeta,
  vehicles,
  zoneOnTimeRates,
  type VehicleStatus,
} from "@/data/logistics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertsCard } from "@/components/dashboard/logistics/alerts-card";
import { DeliveryTrendCard } from "@/components/dashboard/logistics/delivery-trend-card";
import { FleetMapCard } from "@/components/dashboard/logistics/fleet-map-card";
import {
  Meter,
  ShipmentStatusLabel,
} from "@/components/dashboard/logistics/logistics-primitives";

const RING_RADIUS = 26;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function RingGauge({
  value,
  display,
  label,
  note,
}: {
  value: number;
  display: string;
  label: string;
  note: string;
}) {
  const dash = (Math.max(0, Math.min(100, value)) / 100) * RING_CIRCUMFERENCE;
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <div className="relative">
        <svg
          viewBox="0 0 64 64"
          className="size-16 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r={RING_RADIUS}
            fill="none"
            className="stroke-muted"
            strokeWidth="6"
          />
          <circle
            cx="32"
            cy="32"
            r={RING_RADIUS}
            fill="none"
            className="stroke-primary"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${RING_CIRCUMFERENCE}`}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold tabular-nums">
          {display}
        </span>
      </div>
      <p className="text-xs font-medium">{label}</p>
      <p className="text-muted-foreground text-[11px] leading-tight tabular-nums">
        {note}
      </p>
    </div>
  );
}

const FLEET_SEGMENT_CLASSES: Record<VehicleStatus, string> = {
  "on-route": "bg-emerald-500",
  delayed: "bg-amber-500",
  completed: "bg-sky-500",
  idle: "bg-muted-foreground/50",
  maintenance: "bg-rose-500",
};

export function LogisticsOverviewView() {
  const activeVehicles = vehicles.filter(
    (v) => v.status === "on-route" || v.status === "delayed"
  );
  const delayedVehicles = activeVehicles.filter((v) => v.status === "delayed");

  const trendTotals = deliveryTrend.reduce(
    (acc, item) => ({
      delivered: acc.delivered + item.delivered,
      late: acc.late + item.late,
    }),
    { delivered: 0, late: 0 }
  );
  const onTimePct =
    Math.round(
      ((trendTotals.delivered - trendTotals.late) / trendTotals.delivered) *
        1000
    ) / 10;

  const deliveredToday = deliveryTrend[deliveryTrend.length - 1]?.delivered ?? 0;
  const exceptionCount = shipments.filter(
    (s) => s.status === "exception"
  ).length;
  const todayAppts = appointmentsSeed.filter((a) => a.date === "2026-11-24");
  const nextAppt = todayAppts.find((a) => a.status === "scheduled");

  const kpiCards = [
    {
      label: "Active vehicles",
      value: `${activeVehicles.length}`,
      suffix: `/ ${vehicles.length}`,
      note: `${delayedVehicles.length} running late`,
    },
    {
      label: "On-time delivery",
      value: `${onTimePct}%`,
      note: "Last 14 days",
    },
    {
      label: "Delivered today",
      value: number.format(deliveredToday),
      note: `${number.format(remainingPackagesOnBoard)} packages still on board`,
    },
    {
      label: "Exceptions",
      value: `${exceptionCount}`,
      note: "Shipments needing action",
    },
    {
      label: "Dock appointments",
      value: `${todayAppts.length}`,
      note: nextAppt ? `Next at ${nextAppt.time}` : "No more slots today",
    },
  ];

  const activeLoadKg = activeVehicles.reduce((sum, v) => sum + v.loadKg, 0);
  const activeCapacityKg = activeVehicles.reduce(
    (sum, v) => sum + v.capacityKg,
    0
  );
  const loadFactorPct = activeCapacityKg
    ? Math.round((activeLoadKg / activeCapacityKg) * 100)
    : 0;
  const avgFuelPct = activeVehicles.length
    ? Math.round(
        activeVehicles.reduce((sum, v) => sum + v.fuel, 0) /
          activeVehicles.length
      )
    : 0;

  const zoneAverage =
    Math.round(
      (zoneOnTimeRates.reduce((sum, z) => sum + z.rate, 0) /
        zoneOnTimeRates.length) *
        10
    ) / 10;

  const serviceSoonCount = vehicles.filter(
    (v) => v.nextServiceKm - v.mileageKm <= 1000
  ).length;

  const activeShipments = shipments.filter((s) =>
    ["exception", "in-transit", "out-for-delivery"].includes(s.status)
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Logistics</h1>
          <p className="text-muted-foreground text-sm">
            Tuesday, November 24 · New York metro network
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/dashboard/logistics/appointments" />}
          >
            <CalendarClock />
            Appointments
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/dashboard/logistics/shipments?new=1" />}
          >
            <Plus />
            New shipment
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden py-0">
        <div className="bg-border grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-5">
          {kpiCards.map((item, idx) => (
            <div
              key={item.label}
              className={cn(
                "bg-card space-y-1 p-4",
                idx === kpiCards.length - 1 && "col-span-2 lg:col-span-1"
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

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <FleetMapCard />

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Operations</CardTitle>
              <CardDescription>Vehicles currently on the road</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-2">
              <RingGauge
                value={loadFactorPct}
                display={`${loadFactorPct}%`}
                label="Load factor"
                note={`${number.format(activeLoadKg)} of ${number.format(activeCapacityKg)} kg`}
              />
              <RingGauge
                value={onTimePct}
                display={`${onTimePct}%`}
                label="On-time"
                note="Last 14 days"
              />
              <RingGauge
                value={avgFuelPct}
                display={`${avgFuelPct}%`}
                label="Avg fuel"
                note={`${activeVehicles.length} vehicles on route`}
              />
            </CardContent>
          </Card>

          <AlertsCard className="flex-1" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DeliveryTrendCard />

        <Card>
          <CardHeader>
            <CardTitle>On-time by zone</CardTitle>
            <CardDescription>
              {zoneAverage}% average · target 90%
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3.5">
              {zoneOnTimeRates.map((item) => (
                <li key={item.zone} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{item.zone}</span>
                    <span
                      className={cn(
                        "tabular-nums",
                        item.rate < 90
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-muted-foreground"
                      )}
                    >
                      {item.rate}%
                    </span>
                  </div>
                  <div className="bg-muted relative h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-primary h-full rounded-full"
                      style={{ width: `${item.rate}%` }}
                    />
                    <span
                      aria-hidden="true"
                      className="bg-background absolute inset-y-0 w-0.5"
                      style={{ left: "90%" }}
                      title="Target 90%"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fleet status</CardTitle>
            <CardDescription className="tabular-nums">
              {vehicles.length} vehicles
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="flex h-2 gap-0.5 overflow-hidden rounded-full"
              aria-hidden="true"
            >
              {(Object.keys(vehicleStatusMeta) as VehicleStatus[]).map(
                (status) => {
                  const count = vehicles.filter(
                    (v) => v.status === status
                  ).length;
                  if (count === 0) return null;
                  return (
                    <div
                      key={status}
                      className={FLEET_SEGMENT_CLASSES[status]}
                      style={{ width: `${(count / vehicles.length) * 100}%` }}
                    />
                  );
                }
              )}
            </div>

            <ul className="space-y-2">
              {(Object.keys(vehicleStatusMeta) as VehicleStatus[]).map(
                (status) => {
                  const count = vehicles.filter(
                    (v) => v.status === status
                  ).length;
                  return (
                    <li
                      key={status}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={cn(
                            "size-2 rounded-full",
                            vehicleStatusMeta[status].dot
                          )}
                        />
                        {vehicleStatusMeta[status].label}
                      </span>
                      <span className="text-muted-foreground tabular-nums">
                        {count}
                      </span>
                    </li>
                  );
                }
              )}
            </ul>

            <p className="text-muted-foreground border-t pt-3 text-xs">
              {serviceSoonCount} due for service within 1,000 km.{" "}
              <Link
                href="/dashboard/logistics/fleet"
                className="text-foreground underline-offset-4 hover:underline"
              >
                View fleet
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active shipments</CardTitle>
          <CardDescription>
            {activeShipments.length} on the road right now
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/dashboard/logistics/shipments" />}
            >
              All shipments <ArrowRight />
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="bg-muted/40 text-muted-foreground text-xs">
                <tr className="border-b">
                  <th className="px-4 py-2 text-start font-medium">Shipment</th>
                  <th className="px-4 py-2 text-start font-medium">Route</th>
                  <th className="px-4 py-2 text-start font-medium">Vehicle</th>
                  <th className="px-4 py-2 text-start font-medium">
                    Next stop
                  </th>
                  <th className="w-40 px-4 py-2 text-start font-medium">
                    Progress
                  </th>
                  <th className="px-4 py-2 text-start font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {activeShipments.map((shipment) => {
                  const vehicle = vehicleById(shipment.vehicleId);
                  const driver = vehicle ? driverById(vehicle.driverId) : null;
                  const stop = vehicle ? nextStop(vehicle) : null;
                  const delay = vehicle ? delayMinutes(vehicle) : 0;
                  const pct = Math.round((vehicle?.route?.progress ?? 0) * 100);
                  return (
                    <tr key={shipment.id} className="hover:bg-muted/30">
                      <td className="px-4 py-2.5">
                        <Link
                          href={`/dashboard/logistics/shipments?id=${shipment.id}`}
                          className="font-medium tabular-nums underline-offset-4 hover:underline"
                        >
                          {shipment.id}
                        </Link>
                        <p className="text-muted-foreground text-xs">
                          {shipment.client}
                        </p>
                      </td>
                      <td className="px-4 py-2.5">
                        <span className="whitespace-nowrap">
                          {places[shipment.origin].name}{" "}
                          <span className="text-muted-foreground">to</span>{" "}
                          {places[shipment.destination].area}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        {vehicle ? (
                          <>
                            <Link
                              href={`/dashboard/logistics/live-map?vehicle=${vehicle.id}`}
                              className="font-medium underline-offset-4 hover:underline"
                            >
                              {vehicle.id}
                            </Link>
                            <p className="text-muted-foreground text-xs">
                              {driver?.name ?? "Unassigned"}
                            </p>
                          </>
                        ) : (
                          <span className="text-muted-foreground">
                            Unassigned
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        {stop ? (
                          <>
                            <p>{stop.place.area}</p>
                            <p className="text-muted-foreground text-xs tabular-nums">
                              ETA {clock(stop.eta)}
                              {delay > 0 && (
                                <span className="text-amber-600 dark:text-amber-400">
                                  {" "}
                                  · +{delay} min
                                </span>
                              )}
                            </p>
                          </>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <Meter
                            value={pct}
                            label={`${shipment.id} progress`}
                          />
                          <span className="text-muted-foreground w-9 text-end text-xs tabular-nums">
                            {pct}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <ShipmentStatusLabel status={shipment.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
