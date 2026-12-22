"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { PM_OVERVIEW_SERIES } from "@/data/projects";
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

const RANGE_TABS = [
  { value: "90", label: "3 months" },
  { value: "30", label: "30 days" },
  { value: "7", label: "7 days" },
] as const;

const chartConfig = {
  completed: {
    label: "Completed",
    color: "var(--chart-primary)",
  },
  started: {
    label: "Started",
    color: "color-mix(in oklab, var(--chart-primary) 35%, transparent)",
  },
} satisfies ChartConfig;

export function ProjectsOverviewCard() {
  const [range, setRange] = React.useState<"90" | "30" | "7">("90");

  const data = React.useMemo(
    () => PM_OVERVIEW_SERIES.slice(-Number(range)),
    [range]
  );

  const totals = {
    completed: data.reduce((sum, pt) => sum + pt.completed, 0),
    started: data.reduce((sum, pt) => sum + pt.started, 0),
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Projects Overview</CardTitle>
        <CardDescription>Tasks completed vs started</CardDescription>
        <CardAction>
          <Tabs
            value={range}
            onValueChange={(val) => {
              if (val === "90" || val === "30" || val === "7") setRange(val);
            }}
          >
            <TabsList>
              {RANGE_TABS.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {(["completed", "started"] as const).map((key) => (
            <div key={key} className="space-y-0.5">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: chartConfig[key].color }}
                />
                {chartConfig[key].label}
              </p>
              <p className="font-display text-xl tabular-nums">
                {totals[key].toLocaleString("en-US")}
              </p>
            </div>
          ))}
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-56 w-full flex-1"
        >
          <AreaChart data={data} margin={{ left: 0, right: 0 }}>
            <defs>
              <linearGradient
                id="fill-pm-completed"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--color-completed)"
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-completed)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="completed"
              type="monotone"
              stroke="var(--color-completed)"
              strokeWidth={1.5}
              fill="url(#fill-pm-completed)"
            />
            <Area
              dataKey="started"
              type="monotone"
              stroke="var(--color-started)"
              strokeWidth={1.5}
              fill="none"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
