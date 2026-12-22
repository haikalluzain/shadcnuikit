"use client";

import * as React from "react";
import { SALES_COUNTRY_MARKERS } from "@/data/sales";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Map, MapMarker, MarkerContent } from "@/components/ui/map";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORY_OPTIONS = [
  { value: "all", label: "All products", multiplier: 1 },
  { value: "apparel", label: "Apparel", multiplier: 0.42 },
  { value: "electronics", label: "Electronics", multiplier: 0.58 },
] as const;

const SCOPE_OPTIONS = [
  { value: "top", label: "Top countries" },
  { value: "all", label: "All countries" },
] as const;

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const MAP_BOUNDS: [[number, number], [number, number]] = [
  [-125, -32],
  [110, 74],
];

export function SalesByCountriesCard() {
  const [category, setCategory] = React.useState<"all" | "apparel" | "electronics">("all");
  const [scope, setScope] = React.useState<"top" | "all">("top");

  const multiplier =
    CATEGORY_OPTIONS.find((item) => item.value === category)?.multiplier ?? 1;

  const visibleMarkers = React.useMemo(
    () =>
      SALES_COUNTRY_MARKERS.filter((item) =>
        scope === "top" ? Boolean(item.top) : true
      ).map((item) => ({
        ...item,
        scaledSales: Math.round(item.sales * multiplier),
      })),
    [scope, multiplier]
  );

  const topCountry = visibleMarkers[0]!;

  const summaryRows = [
    {
      label: "Top performing country",
      value: currencyFormatter.format(topCountry.scaledSales),
      note: topCountry.name,
    },
    {
      label: "Revenue growth",
      value: category === "all" ? "+34%" : category === "apparel" ? "+28%" : "+41%",
      note: "United States and Canada",
    },
    {
      label: "Period",
      value: "12 months",
      note: "Jan to Dec 2026",
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sales by Countries</CardTitle>
        <CardDescription>Keep track of all orders here</CardDescription>
        <CardAction className="flex gap-2">
          <Select
            items={CATEGORY_OPTIONS.map((opt) => ({
              value: opt.value,
              label: opt.label,
            }))}
            value={category}
            onValueChange={(val) => {
              if (val) setCategory(val as typeof category);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              <SelectGroup>
                {CATEGORY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            items={SCOPE_OPTIONS.map((opt) => ({
              value: opt.value,
              label: opt.label,
            }))}
            value={scope}
            onValueChange={(val) => {
              if (val) setScope(val as typeof scope);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              <SelectGroup>
                {SCOPE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent className="grid flex-1 gap-6 md:grid-cols-[minmax(0,12rem)_1fr]">
        <dl className="flex flex-col justify-between gap-5">
          {summaryRows.map((row) => (
            <div key={row.label} className="space-y-0.5">
              <dt className="text-xs text-muted-foreground">{row.label}</dt>
              <dd className="font-display text-2xl tabular-nums">
                {row.value}
              </dd>
              <dd className="text-xs text-muted-foreground">{row.note}</dd>
            </div>
          ))}
        </dl>

        <div className="relative min-h-72 overflow-hidden rounded-lg border">
          <Map
            bounds={MAP_BOUNDS}
            fitBoundsOptions={{
              padding: { top: 56, bottom: 16, left: 16, right: 16 },
            }}
            scrollZoom={false}
            renderWorldCopies={false}
            attributionControl={{ compact: true }}
          >
            {visibleMarkers.map((country) => (
              <MapMarker
                key={country.code}
                longitude={country.lng}
                latitude={country.lat}
                anchor="bottom"
              >
                <MarkerContent>
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 rounded-md bg-foreground px-2 py-1.5 text-background shadow-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/flags/${country.code.toLowerCase()}.svg`}
                        alt={country.name}
                        className="size-5 shrink-0 rounded-full object-cover"
                      />
                      <div className="leading-tight">
                        <p className="text-[10px] opacity-70">{country.name}</p>
                        <p className="text-xs font-medium tabular-nums">
                          {currencyFormatter.format(country.scaledSales)}
                        </p>
                      </div>
                    </div>
                    <div className="size-0 border-x-[5px] border-t-[5px] border-x-transparent border-t-foreground" />
                  </div>
                </MarkerContent>
              </MapMarker>
            ))}
          </Map>
        </div>
      </CardContent>
    </Card>
  );
}
