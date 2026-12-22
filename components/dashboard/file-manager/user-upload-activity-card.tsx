"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  type UploadActivityRange,
  USER_UPLOAD_ACTIVITY,
} from "@/data/file-manager";

const chartConfig = {
  uploads: {
    label: "Uploads",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

export function UserUploadActivityCard() {
  const [range, setRange] = React.useState<UploadActivityRange>("12m");

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>User Upload Activity</CardTitle>
        <CardDescription>Files uploaded by users</CardDescription>
        <CardAction className="@max-md/card:w-full">
          <Tabs
            value={range}
            onValueChange={(value) => {
              if (value === "12m" || value === "30d" || value === "7d") {
                setRange(value);
              }
            }}
          >
            <TabsList className="@max-md/card:w-full @max-md/card:*:flex-1">
              <TabsTrigger value="12m">12 Months</TabsTrigger>
              <TabsTrigger value="30d">30 Days</TabsTrigger>
              <TabsTrigger value="7d">7 Days</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-[250px] w-full flex-1 [&_.recharts-responsive-container]:min-h-[250px]"
        >
          <AreaChart
            accessibilityLayer
            data={USER_UPLOAD_ACTIVITY[range]}
            margin={{ top: 12, right: 8, left: 8, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fill-uploads" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-uploads)"
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-uploads)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval="preserveStartEnd"
              minTickGap={16}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="uploads"
              type="monotone"
              stroke="var(--color-uploads)"
              strokeWidth={1.5}
              fill="url(#fill-uploads)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
