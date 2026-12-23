"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { MONTHLY_COURSE_PROGRESS } from "@/data/academy";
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

const latest = MONTHLY_COURSE_PROGRESS[MONTHLY_COURSE_PROGRESS.length - 1].progress;
const previous =
  MONTHLY_COURSE_PROGRESS[MONTHLY_COURSE_PROGRESS.length - 2].progress;
const delta = (latest - previous).toFixed(1);

const CHART_CONFIG = {
  progress: {
    label: "Avg. completion",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

export function CourseProgressByMonthCard() {
  return (
    <Card className="h-full min-w-0">
      <CardHeader>
        <CardTitle>Course Progress by Month</CardTitle>
        <CardDescription>Average completion, last 12 months</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl tabular-nums">
              {latest}%
            </span>
            <span className="text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +{delta}%
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            this month vs last month
          </p>
        </div>

        <ChartContainer
          className="aspect-auto min-h-[260px] w-full flex-1"
          config={CHART_CONFIG}
        >
          <AreaChart
            accessibilityLayer
            data={MONTHLY_COURSE_PROGRESS}
            margin={{ left: 0, right: 12, top: 12 }}
          >
            <defs>
              <linearGradient id="fill-progress" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-progress)"
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-progress)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval="preserveStartEnd"
              minTickGap={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={44}
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={(val) => `${val}%`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="progress"
              type="monotone"
              fill="url(#fill-progress)"
              stroke="var(--color-progress)"
              strokeWidth={1.5}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
