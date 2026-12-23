"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { TODAY, conversions, money, money0 } from "@/data/affiliate";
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
  thisMonth: {
    label: "November",
    color: "var(--primary)",
  },
  lastMonth: {
    label: "October",
    color: "color-mix(in oklab, var(--primary) 30%, transparent)",
  },
} satisfies ChartConfig;

function cumulativeByMonth(prefix: string, maxDay: number): number[] {
  const daily = Array<number>(maxDay + 1).fill(0);
  for (const conv of conversions) {
    if (conv.status === "rejected" || !conv.date.startsWith(prefix)) continue;
    const day = Number(conv.date.slice(8, 10));
    if (day <= maxDay) daily[day] += conv.commission;
  }
  let running = 0;
  return daily.slice(1).map((val) => {
    running += val;
    return running;
  });
}

export function EarningsChartCard() {
  const todayDay = Number(TODAY.slice(8, 10));
  const novSeries = cumulativeByMonth("2026-11", todayDay);
  const octSeries = cumulativeByMonth("2026-10", 31);

  const data = octSeries.map((octVal, index) => ({
    day: index + 1,
    lastMonth: Math.round(octVal * 100) / 100,
    thisMonth:
      index < novSeries.length
        ? Math.round(novSeries[index] * 100) / 100
        : undefined,
  }));

  const novTotal = novSeries[todayDay - 1] ?? 0;
  const octSameDay = octSeries[todayDay - 1] ?? 0;
  const diff = novTotal - octSameDay;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Earnings this month</CardTitle>
        <CardDescription className="tabular-nums">
          {money.format(novTotal)} by Nov {todayDay} ·{" "}
          <span
            className={
              diff >= 0
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }
          >
            {diff >= 0 ? "+" : "-"}
            {money0.format(Math.abs(diff))}
          </span>{" "}
          vs Oct {todayDay}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
          <AreaChart data={data} margin={{ left: 0, right: 8, top: 4 }}>
            <defs>
              <linearGradient id="affThisMonth" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-thisMonth)"
                  stopOpacity={0.18}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-thisMonth)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={11}
              ticks={[1, 5, 10, 15, 20, 25, 30]}
              tickFormatter={(value) => `Day ${value}`}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={44}
              fontSize={11}
              tickFormatter={(value) =>
                Number(value) >= 1000
                  ? `$${Math.round(Number(value) / 100) / 10}k`
                  : `$${value}`
              }
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) =>
                    `Day ${payload?.[0]?.payload?.day ?? ""}`
                  }
                  formatter={(value, name) => (
                    <div className="flex w-full justify-between gap-4">
                      <span className="text-muted-foreground">
                        {chartConfig[name as keyof typeof chartConfig]?.label ??
                          name}
                      </span>
                      <span className="font-medium tabular-nums">
                        {money.format(Number(value))}
                      </span>
                    </div>
                  )}
                />
              }
            />
            <Area
              dataKey="lastMonth"
              type="monotone"
              stroke="var(--color-lastMonth)"
              strokeWidth={2}
              fill="transparent"
              strokeDasharray="4 4"
            />
            <Area
              dataKey="thisMonth"
              type="monotone"
              stroke="var(--color-thisMonth)"
              strokeWidth={2}
              fill="url(#affThisMonth)"
              connectNulls={false}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
