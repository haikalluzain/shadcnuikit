"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DAILY_TOKEN_CONSUMPTION,
  TOKEN_CONSUMPTION_MONTHS,
} from "@/data/ai-analytics";

const chartConfig = {
  input: {
    label: "Input tokens",
    color: "var(--chart-1)",
  },
  output: {
    label: "Output tokens",
    color: "var(--chart-3)",
  },
  cost: {
    label: "Est. cost",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const MONTH_ITEMS = TOKEN_CONSUMPTION_MONTHS.map((m) => ({
  value: m,
  label: m,
}));

function ConsumptionTooltip({
  active,
  label,
  payload,
  month,
}: {
  active?: boolean;
  label?: string | number;
  payload?: Array<{ payload: { input: number; output: number } }>;
  month: string;
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const row = payload[0].payload;
  const totalTokens = row.input + row.output;
  const estCost = totalTokens * 0.000165;
  const [monthPart, yearPart] = month.split(" ");

  return (
    <div className="bg-foreground text-background min-w-52 rounded-lg p-3 shadow-md">
      <p className="mb-2 text-sm font-medium">
        {monthPart} {label}, {yearPart}
      </p>
      <div className="space-y-1.5 text-sm">
        <div className="flex items-center justify-between gap-6">
          <span className="opacity-70">Input tokens</span>
          <span className="font-medium tabular-nums">
            {row.input.toLocaleString("en-US")}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="opacity-70">Output tokens</span>
          <span className="font-medium tabular-nums">
            {row.output.toLocaleString("en-US")}
          </span>
        </div>
        <div className="border-background/20 mt-2 space-y-1.5 border-t pt-2">
          <div className="flex items-center justify-between gap-6">
            <span className="opacity-70">Total tokens</span>
            <span className="font-medium tabular-nums">
              {totalTokens.toLocaleString("en-US")}
            </span>
          </div>
          <div className="flex items-center justify-between gap-6">
            <span className="opacity-70">Est. cost</span>
            <span className="font-medium tabular-nums">
              $
              {estCost.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TokenConsumptionCard() {
  const [metric, setMetric] = React.useState<"tokens" | "cost">("tokens");
  const [selectedMonth, setSelectedMonth] = React.useState("Apr 2026");

  const data = React.useMemo(
    () =>
      DAILY_TOKEN_CONSUMPTION.map((row) => ({
        ...row,
        cost: (row.input + row.output) * 0.000165,
      })),
    []
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily token consumption</CardTitle>
        <CardDescription>
          Input and output token volume across your workspace
        </CardDescription>
        <CardAction>
          <div className="flex flex-wrap items-center gap-3">
            {metric === "tokens" && (
              <div className="text-muted-foreground hidden items-center gap-4 text-sm lg:flex">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-(--chart-1)" />
                  Input tokens
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-(--chart-3)" />
                  Output tokens
                </span>
              </div>
            )}

            <Tabs
              value={metric}
              onValueChange={(value) => {
                if (value === "tokens" || value === "cost") {
                  setMetric(value);
                }
              }}
            >
              <TabsList>
                <TabsTrigger value="tokens">Tokens</TabsTrigger>
                <TabsTrigger value="cost">Cost</TabsTrigger>
              </TabsList>
            </Tabs>

            <Select
              value={selectedMonth}
              items={MONTH_ITEMS}
              onValueChange={(value) => {
                if (value) {
                  setSelectedMonth(value);
                }
              }}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end" alignItemWithTrigger={false}>
                <SelectGroup>
                  {TOKEN_CONSUMPTION_MONTHS.map((month) => (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[320px] w-full"
        >
          <BarChart accessibilityLayer data={data} barGap={2}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              ticks={[1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29]}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={48}
              tickFormatter={(value: number) =>
                metric === "tokens"
                  ? value >= 1_000_000
                    ? `${(value / 1_000_000).toFixed(2)}M`
                    : value >= 1_000
                      ? `${Math.round(value / 1_000)}K`
                      : String(value)
                  : `$${Math.round(value)}`
              }
            />
            <ChartTooltip
              cursor={false}
              content={<ConsumptionTooltip month={selectedMonth} />}
            />
            {metric === "tokens" ? (
              <>
                <Bar
                  dataKey="input"
                  fill="var(--chart-1)"
                  radius={4}
                  barSize={6}
                />
                <Bar
                  dataKey="output"
                  fill="var(--chart-3)"
                  radius={4}
                  barSize={6}
                />
              </>
            ) : (
              <Bar
                dataKey="cost"
                fill="var(--chart-1)"
                radius={4}
                barSize={10}
              />
            )}
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
