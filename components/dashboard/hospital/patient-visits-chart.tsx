"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  PATIENT_VISITS_BY_YEAR,
  PATIENT_VISIT_YEARS,
  type PatientVisitYear,
} from "@/data/hospital";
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

const chartConfig = {
  female: {
    label: "Female",
    color: "var(--primary)",
  },
  male: {
    label: "Male",
    color: "color-mix(in oklab, var(--primary) 55%, transparent)",
  },
  child: {
    label: "Child",
    color: "color-mix(in oklab, var(--primary) 25%, transparent)",
  },
} satisfies ChartConfig;

const SERIES_KEYS = ["female", "male", "child"] as const;

export function PatientVisitsChart() {
  const [year, setYear] = React.useState<PatientVisitYear>("2026");
  const data = PATIENT_VISITS_BY_YEAR[year];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Patient Visits by Gender</CardTitle>
        <CardDescription>Monthly visits, {year}</CardDescription>
        <CardAction>
          <Select
            items={PATIENT_VISIT_YEARS}
            value={year}
            onValueChange={(value) => {
              if (value) setYear(value as PatientVisitYear);
            }}
          >
            <SelectTrigger aria-label="Select year">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              <SelectGroup>
                {PATIENT_VISIT_YEARS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {SERIES_KEYS.map((key) => (
            <div key={key} className="space-y-0.5">
              <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: chartConfig[key].color }}
                />
                {chartConfig[key].label}
              </p>
              <p className="font-display text-xl tabular-nums">
                {data
                  .reduce((sum, item) => sum + item[key], 0)
                  .toLocaleString("en-US")}
              </p>
            </div>
          ))}
        </div>

        <ChartContainer
          className="aspect-auto min-h-[260px] w-full flex-1"
          config={chartConfig}
        >
          <LineChart
            accessibilityLayer
            data={data}
            margin={{ left: 4, right: 8, top: 8 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={36}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            {SERIES_KEYS.map((key) => (
              <Line
                key={key}
                dataKey={key}
                type="monotone"
                stroke={`var(--color-${key})`}
                strokeWidth={1.5}
                dot={false}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
