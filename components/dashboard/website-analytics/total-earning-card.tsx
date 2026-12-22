"use client";

import { DollarSign, HandCoins, Triangle } from "lucide-react";
import { Bar, BarChart, XAxis } from "recharts";
import { useIsMobile } from "@/hooks/use-mobile";
import { ANALYTICS_TOTAL_EARNING_SERIES } from "@/data/website-analytics";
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
  desktop: {
    label: "Revenue",
    color: "var(--chart-primary)",
  },
  mobile: {
    label: "Sales",
    color: "color-mix(in oklab, var(--chart-primary) 25%, transparent)",
  },
} satisfies ChartConfig;

export function TotalEarningCard() {
  const isMobile = useIsMobile();

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Total Earning</CardTitle>
        <CardAction>
          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
            +24.2%
            <Triangle className="size-2 fill-current" />
          </span>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between">
        <div className="mb-4 space-y-0.5">
          <p className="font-display text-2xl tabular-nums">83%</p>
          <p className="text-xs text-muted-foreground">of yearly earning goal</p>
        </div>

        <ChartContainer
          className="aspect-21/9! w-full"
          config={chartConfig}
        >
          <BarChart
            accessibilityLayer
            data={ANALYTICS_TOTAL_EARNING_SERIES}
            margin={{ left: -8, right: -8 }}
          >
            <Bar
              dataKey="desktop"
              stackId="a"
              fill="var(--color-desktop)"
              radius={[0, 0, 4, 4]}
              barSize={isMobile ? 20 : 28}
            />
            <Bar
              dataKey="mobile"
              stackId="a"
              fill="var(--color-mobile)"
              radius={[4, 4, 0, 0]}
              barSize={isMobile ? 20 : 28}
            />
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
          </BarChart>
        </ChartContainer>

        <div className="mt-4 divide-y border-t">
          <div className="flex items-center gap-3 py-2.5 last:pb-0">
            <div className="flex size-8 items-center justify-center rounded-full bg-muted">
              <HandCoins className="size-4" />
            </div>
            <div>
              <div className="text-sm font-medium">Total Revenue</div>
              <div className="text-xs text-muted-foreground">
                Client Payment
              </div>
            </div>
            <div className="ms-auto text-sm font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +$126
            </div>
          </div>

          <div className="flex items-center gap-3 py-2.5 last:pb-0">
            <div className="flex size-8 items-center justify-center rounded-full bg-muted">
              <DollarSign className="size-4" />
            </div>
            <div>
              <div className="text-sm font-medium">Total Sales</div>
              <div className="text-xs text-muted-foreground">Refund</div>
            </div>
            <div className="ms-auto text-sm font-medium text-red-600 tabular-nums dark:text-red-400">
              -$98
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
