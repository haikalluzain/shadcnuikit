"use client";

import { TrendingDown } from "lucide-react";
import { Area, AreaChart } from "recharts";
import { ANALYTICS_DAILY_SALES_SERIES } from "@/data/website-analytics";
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
  visitors: {
    label: "Visitors",
  },
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Sales",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

export function AverageDailySalesCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Average Daily Sales</CardTitle>
        <CardAction>
          <TrendingDown className="size-4 text-red-600 dark:text-red-400" />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-0.5">
          <p className="font-display text-2xl tabular-nums">$28,450</p>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-red-600 dark:text-red-400">
              -3.2%
            </span>{" "}
            vs last month
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[100px] w-full"
        >
          <AreaChart
            data={ANALYTICS_DAILY_SALES_SERIES}
            margin={{ top: 5, left: 0, right: 0 }}
          >
            <defs>
              <linearGradient id="fillDailySalesMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.15}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(_val, payload) =>
                    String(payload?.[0]?.payload?.month ?? "")
                  }
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="mobile"
              type="monotone"
              fill="url(#fillDailySalesMobile)"
              stroke="var(--color-mobile)"
              strokeWidth={1.5}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
