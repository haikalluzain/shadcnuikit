"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { PERFORMANCE_SERIES } from "@/data/real-estate";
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

const CHART_CONFIG = {
  revenue: {
    label: "Revenue",
    color: "var(--primary)",
  },
  visit: {
    label: "Visits",
    color: "color-mix(in oklab, var(--primary) 35%, transparent)",
  },
} satisfies ChartConfig;

type Period = keyof typeof PERFORMANCE_SERIES;

const PERIOD_TABS: [Period, string][] = [
  ["weekly", "W"],
  ["monthly", "M"],
  ["yearly", "Y"],
];

export function PerformanceChartCard() {
  const [period, setPeriod] = React.useState<Period>("monthly");
  const data = PERFORMANCE_SERIES[period];

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Performance</CardTitle>
        <CardDescription>Revenue and listing visits</CardDescription>
        <CardAction>
          <Tabs
            value={period}
            onValueChange={(value) => {
              if (value) setPeriod(value as Period);
            }}
          >
            <TabsList>
              {PERIOD_TABS.map(([key, label]) => (
                <TabsTrigger key={key} value={key}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {Object.entries(CHART_CONFIG).map(([key, item]) => (
            <span key={key} className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </div>
        <ChartContainer
          config={CHART_CONFIG}
          className="aspect-auto min-h-56 w-full flex-1"
        >
          <AreaChart
            data={data}
            margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-revenue)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              type="monotone"
              dataKey="visit"
              stroke="var(--color-visit)"
              strokeWidth={1.5}
              fill="none"
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="var(--color-revenue)"
              strokeWidth={1.5}
              fill="url(#fillRevenue)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
