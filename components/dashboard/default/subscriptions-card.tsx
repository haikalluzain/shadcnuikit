"use client";

import { Bar, BarChart, Cell, XAxis } from "recharts";
import { SUBSCRIPTIONS_DATA } from "@/data/default-dashboard";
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
  subscription: {
    label: "Subscriptions",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

export function SubscriptionsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Subscriptions</CardTitle>
        <CardDescription>New subscribers this month</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="space-y-0.5">
          <p className="font-display text-2xl tabular-nums">
            +4,850
          </p>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              +18.1%
            </span>{" "}
            vs last month
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-20 w-full flex-1"
        >
          <BarChart
            accessibilityLayer
            data={SUBSCRIPTIONS_DATA}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <XAxis
              dataKey="month"
              interval={0}
              tickLine={false}
              axisLine={false}
              tickMargin={6}
              fontSize={11}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel indicator="dot" />}
            />
            <Bar dataKey="subscription" radius={4}>
              {SUBSCRIPTIONS_DATA.map((entry, idx) => (
                <Cell
                  key={entry.month}
                  fill={
                    idx === SUBSCRIPTIONS_DATA.length - 1
                      ? "var(--color-subscription)"
                      : "var(--chart-bar-muted)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
