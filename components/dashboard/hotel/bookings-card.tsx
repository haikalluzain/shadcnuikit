"use client";

import * as React from "react";
import { Info } from "lucide-react";
import {
  HOTEL_BOOKING_CHANNELS,
  type BookingChannelPeriodKey,
} from "@/data/hotel";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PERIOD_TABS: Array<{ value: BookingChannelPeriodKey; label: string }> = [
  { value: "daily", label: "D" },
  { value: "weekly", label: "W" },
  { value: "monthly", label: "M" },
  { value: "yearly", label: "Y" },
];

const CHANNELS = [
  {
    key: "onlineBooking" as const,
    label: "Online",
    color: "var(--chart-primary)",
  },
  {
    key: "offlineBooking" as const,
    label: "Offline",
    color: "color-mix(in oklab, var(--chart-primary) 22%, transparent)",
  },
];

export function BookingsCard() {
  const [period, setPeriod] =
    React.useState<BookingChannelPeriodKey>("monthly");
  const current = HOTEL_BOOKING_CHANNELS[period];
  const total = current.onlineBooking + current.offlineBooking;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bookings</CardTitle>
        <CardDescription>Online vs offline channels</CardDescription>
        <CardAction>
          <Tabs
            value={period}
            onValueChange={(val) => {
              if (val) setPeriod(String(val) as BookingChannelPeriodKey);
            }}
          >
            <TabsList>
              {PERIOD_TABS.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="space-y-0.5">
          <p className="font-display text-2xl tabular-nums">
            {total.toLocaleString("en-US")}
          </p>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +{current.change}%
            </span>{" "}
            total bookings vs previous period
          </p>
        </div>

        <div className="flex h-2 w-full gap-1">
          {CHANNELS.map((ch) => (
            <div
              key={ch.key}
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${(current[ch.key] / total) * 100}%`,
                backgroundColor: ch.color,
              }}
            />
          ))}
        </div>

        <ul className="space-y-2.5">
          {CHANNELS.map((ch) => (
            <li key={ch.key} className="flex items-center gap-2 text-sm">
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: ch.color }}
              />
              <span>{ch.label}</span>
              <span className="ms-auto font-medium tabular-nums">
                {current[ch.key].toLocaleString("en-US")}
              </span>
              <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
                {Math.round((current[ch.key] / total) * 100)}%
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-auto flex items-center gap-1.5 border-t pt-4 text-xs text-muted-foreground">
          <Info className="size-3.5 shrink-0" />
          Unlock in-depth analysis with a premium subscription.
        </p>
      </CardContent>
    </Card>
  );
}
