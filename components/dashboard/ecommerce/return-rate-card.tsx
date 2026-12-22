"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { ECOMMERCE_RETURN_RATE_SERIES } from "@/data/ecommerce";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const chartConfig = {
  returning: {
    label: "Returning",
    color: "oklch(0.696 0.17 162.48)",
  },
  new: {
    label: "New",
    color: "oklch(0.769 0.188 70.08)",
  },
} satisfies ChartConfig;

const RANGE_SLICES = {
  week: 4,
  month: 6,
  year: 12,
} as const;

type RangeKey = keyof typeof RANGE_SLICES;

export function EcommerceReturnRateCard() {
  const [range, setRange] = React.useState<RangeKey>("year");
  const returningGradId = React.useId().replace(/:/g, "");
  const newGradId = React.useId().replace(/:/g, "");

  const visibleData = ECOMMERCE_RETURN_RATE_SERIES.slice(-RANGE_SLICES[range]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Returning Rate</CardTitle>
        <CardDescription>
          Revenue from returning vs new customers
        </CardDescription>
        <CardAction>
          <Tabs
            value={range}
            onValueChange={(val) => {
              if (val) setRange(val as RangeKey);
            }}
          >
            <TabsList>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
              <TabsTrigger value="year">Year</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-xl tabular-nums">$42,379</span>
          <span className="text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
            +2.5%
            <span className="ms-1 font-normal text-muted-foreground">
              vs last period
            </span>
          </span>
          <div className="ms-auto flex items-center gap-4">
            {(Object.keys(chartConfig) as (keyof typeof chartConfig)[]).map(
              (key) => (
                <div key={key} className="flex items-center gap-1.5 text-xs">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: chartConfig[key].color }}
                  />
                  <span className="text-muted-foreground">
                    {chartConfig[key].label}
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-52 w-full"
        >
          <AreaChart
            accessibilityLayer
            data={visibleData}
            margin={{ left: 0, right: 0 }}
          >
            <defs>
              <linearGradient id={returningGradId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-returning)"
                  stopOpacity={0.2}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-returning)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id={newGradId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-new)"
                  stopOpacity={0.2}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-new)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              interval={0}
              padding={{ left: 10, right: 10 }}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="new"
              type="monotone"
              stroke="var(--color-new)"
              strokeWidth={1.5}
              fill={`url(#${newGradId})`}
            />
            <Area
              dataKey="returning"
              type="monotone"
              stroke="var(--color-returning)"
              strokeWidth={1.5}
              fill={`url(#${returningGradId})`}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
