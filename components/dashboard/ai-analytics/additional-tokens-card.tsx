"use client";

import * as React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";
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
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  ADDITIONAL_TOKENS_COST,
  ADDITIONAL_TOKENS_SERIES,
  type TimeRangeKey,
} from "@/data/ai-analytics";
import { TimeRangeTabs } from "./time-range-tabs";

const chartConfig = {
  tokens: {
    label: "Tokens",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

function formatTokenTick(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toLocaleString("en-US")}M`;
  }
  if (value >= 1_000) {
    return `${Math.round(value / 1_000)}k`;
  }
  return String(value);
}

export function AdditionalTokensCard() {
  const [range, setRange] = React.useState<TimeRangeKey>("7d");
  const series = ADDITIONAL_TOKENS_SERIES[range];
  const average =
    series.reduce((sum, item) => sum + item.tokens, 0) / series.length;
  const averageLabel =
    average >= 1_000_000
      ? `${(average / 1_000_000).toFixed(2)}M`
      : average >= 1_000
        ? `${(average / 1_000).toFixed(2)}K`
        : String(Math.round(average));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Additional Tokens</CardTitle>
        <CardDescription>
          Avg {averageLabel}{" "}
          <span className="text-foreground font-medium">
            ({ADDITIONAL_TOKENS_COST[range]})
          </span>
        </CardDescription>
        <CardAction>
          <TimeRangeTabs value={range} onValueChange={setRange} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-[190px] w-full flex-1"
        >
          <LineChart
            accessibilityLayer
            data={series}
            margin={{ top: 10, right: 10, bottom: 0, left: 0 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={44}
              domain={[0, 1_250_000]}
              ticks={[0, 250_000, 500_000, 750_000, 1_000_000, 1_250_000]}
              tickFormatter={formatTokenTick}
            />
            <ReferenceLine
              y={1_000_000}
              stroke="var(--destructive)"
              strokeOpacity={0.4}
              strokeDasharray="6 6"
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideLabel
                  formatter={(value) => (
                    <span className="font-medium tabular-nums">
                      {Number(value).toLocaleString("en-US")} tokens
                    </span>
                  )}
                />
              }
            />
            <Line
              dataKey="tokens"
              type="monotone"
              stroke="var(--chart-primary)"
              strokeWidth={1.5}
              dot={false}
              activeDot={{
                r: 4,
                fill: "var(--card)",
                stroke: "var(--chart-primary)",
              }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
