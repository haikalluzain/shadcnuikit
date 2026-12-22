"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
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
import { MONTHLY_FILE_TRANSFER } from "@/data/file-manager";

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-primary)",
  },
  mobile: {
    label: "Mobile",
    color: "color-mix(in oklab, var(--chart-primary) 30%, transparent)",
  },
} satisfies ChartConfig;

export function ChartFileTransferCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Monthly File Transfer</CardTitle>
        <CardDescription>Transfers by device, last 12 months</CardDescription>
        <CardAction className="flex items-center gap-4">
          {(Object.keys(chartConfig) as Array<keyof typeof chartConfig>).map(
            (key) => (
              <span
                key={key}
                className="text-muted-foreground flex items-center gap-1.5 text-xs"
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: chartConfig[key].color }}
                />
                {chartConfig[key].label}
              </span>
            )
          )}
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <ChartContainer
          className="aspect-auto min-h-[250px] w-full flex-1"
          config={chartConfig}
        >
          <BarChart accessibilityLayer data={MONTHLY_FILE_TRANSFER}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value: string) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar
              dataKey="desktop"
              stackId="a"
              fill="var(--color-desktop)"
              radius={[0, 0, 4, 4]}
              barSize={20}
            />
            <Bar
              dataKey="mobile"
              stackId="a"
              fill="var(--color-mobile)"
              radius={[4, 4, 0, 0]}
              barSize={20}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
