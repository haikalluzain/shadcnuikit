"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { toast } from "sonner";
import { HR_ATTENDANCE_OVERVIEW_DATA } from "@/data/hr";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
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
  onTime: {
    label: "On-Time",
    color: "var(--chart-primary)",
  },
  late: {
    label: "Late",
    color: "color-mix(in oklab, var(--chart-primary) 45%, transparent)",
  },
  absent: {
    label: "Absent",
    color: "color-mix(in oklab, var(--chart-primary) 20%, transparent)",
  },
} satisfies ChartConfig;

const LEGEND_TOTALS = (
  Object.keys(chartConfig) as Array<keyof typeof chartConfig>
).map((key) => ({
  key,
  ...chartConfig[key],
  total: HR_ATTENDANCE_OVERVIEW_DATA.reduce((sum, pt) => sum + pt[key], 0),
}));

const GRAND_TOTAL = LEGEND_TOTALS.reduce((sum, item) => sum + item.total, 0);

export function AttendanceOverviewCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Overview</CardTitle>
        <CardAction>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              toast.info("Showing 7-day workforce attendance distribution.")
            }
          >
            See Detail
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="mb-6 flex flex-wrap items-end gap-x-8 gap-y-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl tabular-nums">90.3%</span>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                +2.7%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Attendance rate</p>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl tabular-nums">
                1,082
                <span className="text-base text-muted-foreground">/1,198</span>
              </span>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                +1.3%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Today&apos;s attendance
            </p>
          </div>

          <div className="flex gap-6 sm:ms-auto">
            {LEGEND_TOTALS.map((item) => (
              <div key={item.key}>
                <span
                  className="mb-1 block h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm font-medium">
                  {Math.round((item.total / GRAND_TOTAL) * 100)}%
                </p>
              </div>
            ))}
          </div>
        </div>

        <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full">
          <BarChart
            accessibilityLayer
            data={HR_ATTENDANCE_OVERVIEW_DATA}
            barCategoryGap="30%"
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar
              dataKey="onTime"
              stackId="a"
              fill="var(--color-onTime)"
              maxBarSize={32}
            />
            <Bar
              dataKey="late"
              stackId="a"
              fill="var(--color-late)"
              maxBarSize={32}
            />
            <Bar
              dataKey="absent"
              stackId="a"
              fill="var(--color-absent)"
              maxBarSize={32}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
