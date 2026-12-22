"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { ECOMMERCE_REVENUE_SERIES } from "@/data/ecommerce";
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

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-primary)",
  },
  mobile: {
    label: "Mobile",
    color: "color-mix(in oklab, var(--chart-primary) 35%, transparent)",
  },
} satisfies ChartConfig;

const LEGEND_TOTALS: { key: keyof typeof chartConfig; value: string }[] = [
  { key: "desktop", value: "24,828" },
  { key: "mobile", value: "25,010" },
];

export function EcommerceTotalRevenueCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Revenue</CardTitle>
        <CardDescription>Income in the last 6 months</CardDescription>
        <CardAction className="flex items-center gap-4">
          {LEGEND_TOTALS.map((item) => (
            <div key={item.key} className="flex items-center gap-1.5 text-xs">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: chartConfig[item.key].color }}
              />
              <span className="text-muted-foreground">
                {chartConfig[item.key].label}
              </span>
              <span className="font-medium tabular-nums">{item.value}</span>
            </div>
          ))}
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-60 w-full"
        >
          <BarChart
            accessibilityLayer
            data={ECOMMERCE_REVENUE_SERIES}
            barGap={4}
            margin={{ left: 0, right: 0 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={8}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar
              dataKey="desktop"
              fill="var(--color-desktop)"
              radius={4}
              maxBarSize={28}
            />
            <Bar
              dataKey="mobile"
              fill="var(--color-mobile)"
              radius={4}
              maxBarSize={28}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
