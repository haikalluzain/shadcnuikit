"use client";

import * as React from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  SALES_REVENUE_PERIODS,
  type RevenuePeriod,
} from "@/data/sales";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-primary)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

export function SalesRevenueChartCard() {
  const [period, setPeriod] = React.useState<RevenuePeriod>("daily");
  const [series, setSeries] = React.useState<"desktop" | "mobile">("desktop");

  const { data, description, barSize, tickInterval } =
    SALES_REVENUE_PERIODS[period];

  const totals = React.useMemo(
    () => ({
      desktop: data.reduce((sum, item) => sum + item.desktop, 0),
      mobile: data.reduce((sum, item) => sum + item.mobile, 0),
    }),
    [data]
  );

  return (
    <Card className="h-full">
      <CardHeader className="@max-md/card:grid!">
        <CardTitle>Revenue Chart</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Tabs
            value={period}
            onValueChange={(val) => {
              if (val) setPeriod(val as RevenuePeriod);
            }}
          >
            <TabsList>
              {(Object.keys(SALES_REVENUE_PERIODS) as RevenuePeriod[]).map(
                (key) => (
                  <TabsTrigger key={key} value={key}>
                    {SALES_REVENUE_PERIODS[key].label}
                  </TabsTrigger>
                )
              )}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div
          className="flex gap-8"
          role="radiogroup"
          aria-label="Revenue series"
        >
          {(["desktop", "mobile"] as const).map((key) => {
            const active = series === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={active}
                data-active={active}
                className="group space-y-0.5 text-left opacity-50 transition-opacity hover:opacity-80 data-[active=true]:opacity-100"
                onClick={() => setSeries(key)}
              >
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-2 rounded-full bg-primary" />
                  {chartConfig[key].label}
                </span>
                <span className="block font-display text-xl tabular-nums">
                  {totals[key].toLocaleString("en-US")}
                </span>
              </button>
            );
          })}
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-[150px] w-full flex-1 [&_.recharts-responsive-container]:min-h-[150px]"
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ left: 16, right: 16, bottom: 0 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={tickInterval}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  className="w-[160px]"
                  nameKey={series}
                  labelFormatter={(_value, payload) =>
                    String(payload?.[0]?.payload?.range ?? "")
                  }
                />
              }
            />
            <Bar
              dataKey={series}
              fill={`var(--color-${series})`}
              radius={[3, 3, 0, 0]}
              barSize={barSize}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
