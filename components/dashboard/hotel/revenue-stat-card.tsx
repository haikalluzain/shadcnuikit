"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { HOTEL_REVENUE_PERIODS, type RevenuePeriodKey } from "@/data/hotel";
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

const PERIOD_TABS: Array<{ value: RevenuePeriodKey; label: string }> = [
  { value: "weekly", label: "Week" },
  { value: "monthly", label: "Month" },
  { value: "yearly", label: "Year" },
];

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-primary)",
  },
  projected: {
    label: "Projected",
    color: "color-mix(in oklab, var(--chart-primary) 18%, transparent)",
  },
} satisfies ChartConfig;

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export function RevenueStatCard() {
  const [period, setPeriod] = React.useState<RevenuePeriodKey>("weekly");
  const { data, total, percentageChange } = HOTEL_REVENUE_PERIODS[period];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue</CardTitle>
        <CardDescription>Actual vs projected</CardDescription>
        <CardAction>
          <Tabs
            value={period}
            onValueChange={(val) => {
              if (val) setPeriod(String(val) as RevenuePeriodKey);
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
      <CardContent className="flex flex-col gap-4">
        <div className="space-y-0.5">
          <p className="font-display text-2xl tabular-nums">
            {currencyFormatter.format(total)}
          </p>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +{percentageChange}%
            </span>{" "}
            vs previous period
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-44 w-full flex-1"
        >
          <BarChart data={data} margin={{ left: 0, right: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={8} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar
              dataKey="revenue"
              stackId="stack"
              fill="var(--color-revenue)"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="projected"
              stackId="stack"
              fill="var(--color-projected)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
