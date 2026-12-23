"use client";

import { Label, Pie, PieChart } from "recharts";
import { ACTIVITY_BREAKDOWN } from "@/data/academy";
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

const CHART_CONFIG = {
  hours: { label: "Share" },
  mentoring: {
    label: "Mentoring",
    color: "var(--primary)",
  },
  organization: {
    label: "Organization",
    color: "color-mix(in oklab, var(--primary) 55%, transparent)",
  },
  planning: {
    label: "Planning",
    color: "color-mix(in oklab, var(--primary) 22%, transparent)",
  },
} satisfies ChartConfig;

const CHART_DATA = ACTIVITY_BREAKDOWN.map((item) => ({
  source: item.source,
  hours: item.hours,
  fill: `var(--color-${item.source})`,
}));

export function MostActivityCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Most Activity</CardTitle>
        <CardDescription>Time spent by activity type</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <ChartContainer
          config={CHART_CONFIG}
          className="mx-auto aspect-square w-full max-w-44"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel indicator="dot" />}
            />
            <Pie
              data={CHART_DATA}
              dataKey="hours"
              nameKey="source"
              innerRadius="72%"
              outerRadius="100%"
              paddingAngle={2}
              cornerRadius={4}
              stroke="none"
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) - 6}
                          className="fill-foreground text-lg font-semibold"
                        >
                          124h
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 14}
                          className="fill-muted-foreground text-xs"
                        >
                          this month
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

        <ul className="divide-y">
          {ACTIVITY_BREAKDOWN.map((item) => (
            <li
              key={item.source}
              className="flex items-center gap-2 py-2.5 text-sm last:pb-0"
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="flex-1">{item.label}</span>
              <span className="font-medium tabular-nums">{item.hours}%</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
