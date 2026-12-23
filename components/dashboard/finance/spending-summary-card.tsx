"use client";

import { Label, Pie, PieChart } from "recharts";
import { SPENDING_SUMMARY } from "@/data/finance";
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

const chartData = SPENDING_SUMMARY.map((item) => ({
  ...item,
  fill: `var(--color-${item.category})`,
}));

const totalSpent = chartData.reduce((sum, item) => sum + item.amount, 0);

const chartConfig = {
  amount: {
    label: "Amount",
  },
  food: {
    label: "Food & Drink",
    color: "var(--primary)",
  },
  grocery: {
    label: "Grocery",
    color: "color-mix(in oklab, var(--primary) 65%, transparent)",
  },
  shopping: {
    label: "Shopping",
    color: "color-mix(in oklab, var(--primary) 40%, transparent)",
  },
  transport: {
    label: "Transport",
    color: "color-mix(in oklab, var(--primary) 20%, transparent)",
  },
} satisfies ChartConfig;

export function SpendingSummaryCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Spending Summary</CardTitle>
        <CardDescription>Expenses by category this month</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-44"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel indicator="dot" />}
            />
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="category"
              innerRadius="72%"
              outerRadius="100%"
              paddingAngle={2}
              cornerRadius={4}
              stroke="none"
            >
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox)) return null;
                  const cy = viewBox.cy ?? 0;
                  return (
                    <text
                      x={viewBox.cx}
                      y={cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={cy - 6}
                        className="fill-foreground text-lg font-semibold"
                      >
                        ${totalSpent.toLocaleString("en-US")}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={cy + 14}
                        className="fill-muted-foreground text-xs"
                      >
                        spent
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <ul className="divide-y">
          {chartData.map((item) => (
            <li
              key={item.category}
              className="flex items-center gap-2 py-2.5 text-sm last:pb-0"
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: chartConfig[item.category].color }}
              />
              <span className="flex-1">
                {chartConfig[item.category].label}
              </span>
              <span className="text-muted-foreground text-xs tabular-nums">
                {Math.round((item.amount / totalSpent) * 100)}%
              </span>
              <span className="w-16 text-end font-medium tabular-nums">
                ${item.amount.toLocaleString("en-US")}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
