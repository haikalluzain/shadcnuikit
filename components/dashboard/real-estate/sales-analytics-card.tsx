"use client";

import * as React from "react";
import { Label, Pie, PieChart } from "recharts";
import {
  SALES_ANALYTICS_DATA,
  SALES_ANALYTICS_MONTHS,
} from "@/data/real-estate";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const CHART_CONFIG = {
  value: { label: "Sales" },
  online: {
    label: "Online Sale",
    color: "var(--primary)",
  },
  offline: {
    label: "Offline Sale",
    color: "color-mix(in oklab, var(--primary) 65%, transparent)",
  },
  agent: {
    label: "Agent Sale",
    color: "color-mix(in oklab, var(--primary) 38%, transparent)",
  },
  marketing: {
    label: "Marketing Sale",
    color: "color-mix(in oklab, var(--primary) 18%, transparent)",
  },
} satisfies ChartConfig;

export function SalesAnalyticsCard() {
  const [month, setMonth] = React.useState<string>("jan-2022");
  const channels = SALES_ANALYTICS_DATA[month] ?? SALES_ANALYTICS_DATA["jan-2022"];

  const { total, chartData } = React.useMemo(
    () => ({
      total: channels.reduce((acc, item) => acc + item.value, 0),
      chartData: channels.map((item) => ({
        ...item,
        fill: `var(--color-${item.key})`,
      })),
    }),
    [channels]
  );

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sales Analytics</CardTitle>
        <CardDescription>Revenue by sales channel</CardDescription>
        <CardAction>
          <Select
            value={month}
            items={SALES_ANALYTICS_MONTHS}
            onValueChange={(value) => {
              if (value) setMonth(value);
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              <SelectGroup>
                {SALES_ANALYTICS_MONTHS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="grid flex-1 grid-cols-1 items-center gap-6 sm:grid-cols-[176px_1fr]">
        <ChartContainer
          config={CHART_CONFIG}
          className="mx-auto aspect-square h-44"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="key"
              innerRadius={62}
              outerRadius={80}
              paddingAngle={2}
              cornerRadius={3}
              strokeWidth={0}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 8}
                          className="fill-muted-foreground text-xs"
                        >
                          Total
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 12}
                          className="fill-foreground font-display text-lg"
                        >
                          {currencyFormatter.format(total)}
                        </tspan>
                      </text>
                    );
                  }
                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
          {channels.map((item) => (
            <li key={item.key} className="space-y-0.5">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </p>
              <p className="flex items-baseline gap-1.5">
                <span className="font-display text-xl tabular-nums">
                  {currencyFormatter.format(item.value)}
                </span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {Math.round((item.value / total) * 100)}%
                </span>
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
