"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts";
import { toast } from "sonner";
import { MONTHLY_EXPENSES } from "@/data/finance";
import { Button } from "@/components/ui/button";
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

const chartConfig = {
  expenses: {
    label: "Expenses",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

const DEFAULT_ACTIVE_INDEX = MONTHLY_EXPENSES.length - 1;

export function MonthlyExpensesCard() {
  const [activeIndex, setActiveIndex] = React.useState(DEFAULT_ACTIVE_INDEX);
  const current = MONTHLY_EXPENSES[activeIndex] ?? MONTHLY_EXPENSES[DEFAULT_ACTIVE_INDEX];
  const previous = MONTHLY_EXPENSES[activeIndex - 1];
  const deltaPercent = previous
    ? ((current.expenses - previous.expenses) / previous.expenses) * 100
    : 0;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Monthly Expenses</CardTitle>
        <CardDescription>Last 6 months</CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="outline"
            onClick={() => toast.info("Opened Monthly Expenses report.")}
          >
            View report
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl tabular-nums">
              ${current.expenses.toLocaleString("en-US")}
            </span>
            {previous && (
              <span
                className={
                  deltaPercent <= 0
                    ? "text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400"
                    : "text-xs font-medium text-red-600 tabular-nums dark:text-red-400"
                }
              >
                {deltaPercent > 0 ? "+" : ""}
                {deltaPercent.toFixed(1)}%
              </span>
            )}
          </div>
          <p className="text-muted-foreground text-xs">
            {current.month} vs previous month
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-40 w-full flex-1"
        >
          <BarChart
            accessibilityLayer
            data={MONTHLY_EXPENSES}
            margin={{ left: 0, right: 0, top: 4 }}
            onMouseMove={(state) => {
              if (state?.activeTooltipIndex != null) {
                const idx = Number(state.activeTooltipIndex);
                if (!Number.isNaN(idx)) setActiveIndex(idx);
              }
            }}
            onMouseLeave={() => setActiveIndex(DEFAULT_ACTIVE_INDEX)}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel indicator="dot" />}
            />
            <Bar dataKey="expenses" radius={6} barSize={32}>
              {MONTHLY_EXPENSES.map((entry, idx) => (
                <Cell
                  key={entry.month}
                  fill={
                    idx === activeIndex
                      ? "var(--primary)"
                      : "color-mix(in oklab, var(--primary) 14%, transparent)"
                  }
                  className="transition-colors"
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
