"use client";

import * as React from "react";
import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";
import { cn } from "cn";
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
  AI_MODELS,
  type TimeRangeKey,
  USAGE_BY_MODEL_AVG,
  USAGE_BY_MODEL_COST,
  USAGE_BY_MODEL_SERIES,
} from "@/data/ai-analytics";
import { TimeRangeTabs } from "./time-range-tabs";

const chartConfig = {
  tokens: {
    label: "Tokens",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

function ModelIconMask({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const src = `/images/ai-icons/${slug}.svg`;
  return (
    <span
      aria-hidden
      className={cn("bg-foreground inline-block size-full", className)}
      style={{
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

function ModelBarLabel({
  x,
  y,
  width,
  index,
}: {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  index?: number;
}) {
  const model = AI_MODELS[index ?? 0];
  if (!model) {
    return null;
  }
  const numX = Number(x ?? 0);
  const numY = Number(y ?? 0);
  const numWidth = Number(width ?? 0);

  return (
    <foreignObject x={numX + numWidth / 2 - 9} y={numY - 26} width={18} height={18}>
      <ModelIconMask slug={model.slug} />
    </foreignObject>
  );
}

function formatYAxisTick(value: number): string {
  return value >= 1_000 ? `${Math.round(value / 1_000)}k` : String(value);
}

export function UsageByModelCard() {
  const [range, setRange] = React.useState<TimeRangeKey>("7d");
  const data = AI_MODELS.map((model, idx) => ({
    ...model,
    tokens: USAGE_BY_MODEL_SERIES[range][idx] ?? 0,
  }));

  const totalTokens = data.reduce((sum, item) => sum + item.tokens, 0);
  const topModel = data.reduce((best, item) =>
    item.tokens > best.tokens ? item : best
  );

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Usage by Model</CardTitle>
        <CardDescription>
          Avg {USAGE_BY_MODEL_AVG[range]}{" "}
          <span className="text-foreground font-medium">
            ({USAGE_BY_MODEL_COST[range]})
          </span>
        </CardDescription>
        <CardAction>
          <TimeRangeTabs value={range} onValueChange={setRange} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-[170px] w-full flex-1"
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 30, right: 10, bottom: 0, left: 0 }}
          >
            <XAxis dataKey="name" hide />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={36}
              domain={[0, 50_000]}
              ticks={[0, 10_000, 20_000, 30_000, 40_000, 50_000]}
              tickFormatter={formatYAxisTick}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value) => (
                    <span className="font-medium tabular-nums">
                      {Number(value).toLocaleString("en-US")} tokens
                    </span>
                  )}
                />
              }
            />
            <Bar
              dataKey="tokens"
              fill="var(--chart-3)"
              radius={6}
              barSize={20}
            >
              <LabelList dataKey="tokens" content={<ModelBarLabel />} />
            </Bar>
          </BarChart>
        </ChartContainer>
        <p className="text-muted-foreground flex items-center gap-2 text-sm">
          <span className="size-4 shrink-0">
            <ModelIconMask slug={topModel.slug} />
          </span>
          {topModel.name}: {(topModel.tokens / 1_000).toFixed(1)}k tokens (
          {Math.round((topModel.tokens / totalTokens) * 100)}% of total volume)
        </p>
      </CardContent>
    </Card>
  );
}
