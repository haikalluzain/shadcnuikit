"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { deliveryTrend, number } from "@/data/logistics";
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
  delivered: {
    label: "Delivered",
    color: "var(--primary)",
  },
  late: {
    label: "Late",
    color: "color-mix(in oklab, var(--primary) 35%, transparent)",
  },
} satisfies ChartConfig;

export function DeliveryTrendCard() {
  const [range, setRange] = React.useState("14");
  const slice = deliveryTrend.slice(-Number(range));
  const totalDelivered = slice.reduce((sum, item) => sum + item.delivered, 0);
  const totalLate = slice.reduce((sum, item) => sum + item.late, 0);
  const lateRate =
    totalDelivered > 0
      ? Math.round((totalLate / totalDelivered) * 1000) / 10
      : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Deliveries</CardTitle>
        <CardDescription className="tabular-nums">
          {number.format(totalDelivered)} packages · {lateRate}% late
        </CardDescription>
        <CardAction>
          <Tabs value={range} onValueChange={setRange}>
            <TabsList>
              <TabsTrigger value="7">7d</TabsTrigger>
              <TabsTrigger value="14">14d</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-48 w-full">
          <AreaChart data={slice} margin={{ left: 0, right: 4, top: 4 }}>
            <defs>
              <linearGradient id="deliveredFill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-delivered)"
                  stopOpacity={0.2}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-delivered)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={11}
              minTickGap={16}
            />
            <YAxis hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="delivered"
              type="monotone"
              stroke="var(--color-delivered)"
              strokeWidth={2}
              fill="url(#deliveredFill)"
            />
            <Area
              dataKey="late"
              type="monotone"
              stroke="var(--color-late)"
              strokeWidth={2}
              fill="transparent"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
