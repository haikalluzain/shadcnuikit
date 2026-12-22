"use client";

import * as React from "react";
import { Cell, Label, Pie, PieChart } from "recharts";
import { cn } from "@/lib/utils";
import { PM_EFFICIENCY_MONTHS } from "@/data/projects";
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

const totalVisitors = PM_EFFICIENCY_MONTHS.reduce(
  (sum, item) => sum + item.visitors,
  0
);

const chartConfig = {
  visitors: { label: "Visitors" },
  ...Object.fromEntries(
    PM_EFFICIENCY_MONTHS.map((m) => [m.month, { label: m.label }])
  ),
} satisfies ChartConfig;

const ACTIVE_COLOR = "var(--chart-primary)";
const INACTIVE_SLICE_COLOR =
  "color-mix(in oklab, var(--chart-primary) 14%, transparent)";
const INACTIVE_DOT_COLOR =
  "color-mix(in oklab, var(--chart-primary) 35%, transparent)";

export function ProjectEfficiencyCard() {
  const [activeMonth, setActiveMonth] = React.useState(
    PM_EFFICIENCY_MONTHS[0].month
  );
  const current =
    PM_EFFICIENCY_MONTHS.find((m) => m.month === activeMonth) ??
    PM_EFFICIENCY_MONTHS[0];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Efficiency</CardTitle>
        <CardDescription>Visitors by month, January to May</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center justify-between gap-5">
        <ChartContainer
          config={chartConfig}
          className="aspect-square h-36"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={PM_EFFICIENCY_MONTHS}
              dataKey="visitors"
              nameKey="month"
              innerRadius={50}
              outerRadius={66}
              paddingAngle={2}
              cornerRadius={3}
              strokeWidth={0}
            >
              {PM_EFFICIENCY_MONTHS.map((item) => (
                <Cell
                  key={item.month}
                  fill={
                    item.month === activeMonth
                      ? ACTIVE_COLOR
                      : INACTIVE_SLICE_COLOR
                  }
                  className="cursor-pointer"
                  onClick={() => setActiveMonth(item.month)}
                />
              ))}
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
                          y={(viewBox.cy ?? 0) - 8}
                          className="fill-muted-foreground text-xs"
                        >
                          {current.label}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 12}
                          className="fill-foreground font-display text-lg"
                        >
                          {current.visitors}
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

        <ul className="w-full space-y-1">
          {PM_EFFICIENCY_MONTHS.map((item) => {
            const isSelected = item.month === activeMonth;
            return (
              <li key={item.month}>
                <button
                  type="button"
                  onClick={() => setActiveMonth(item.month)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm transition-colors hover:bg-muted/60",
                    isSelected && "bg-muted"
                  )}
                >
                  <span
                    className="size-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: isSelected
                        ? ACTIVE_COLOR
                        : INACTIVE_DOT_COLOR,
                    }}
                  />
                  <span>{item.label}</span>
                  <span className="ms-auto font-medium tabular-nums">
                    {item.visitors}
                  </span>
                  <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
                    {Math.round((item.visitors / totalVisitors) * 100)}%
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
