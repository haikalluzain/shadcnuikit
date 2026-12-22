"use client";

import * as React from "react";
import { Area, AreaChart, XAxis, YAxis } from "recharts";
import { REVENUE_DATA } from "@/data/default-dashboard";
import {
  Card,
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

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

export function TotalRevenueCard() {
  const gradientId = React.useId().replace(/:/g, "");

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Total Revenue</CardTitle>
        <CardDescription>Revenue this month</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="space-y-0.5">
          <p className="font-display text-2xl tabular-nums">
            $15,231.89
          </p>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              +20.1%
            </span>{" "}
            vs last month
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-20 w-full flex-1"
        >
          <AreaChart
            accessibilityLayer
            data={REVENUE_DATA}
            margin={{ top: 4, right: 4, bottom: 0, left: 4 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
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
            <XAxis
              dataKey="month"
              interval={0}
              padding={{ left: 12, right: 12 }}
              tickLine={false}
              axisLine={false}
              tickMargin={6}
              fontSize={11}
            />
            <YAxis
              hide
              domain={["dataMin - 1500", "dataMax + 500"]}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="var(--color-revenue)"
              strokeWidth={1.5}
              fill={`url(#${gradientId})`}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
