"use client";

import * as React from "react";
import { CalendarIcon, Download } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { toast } from "sonner";
import {
  CAMPAIGN_OVERVIEW_PERIODS,
  type CampaignRangeKey,
} from "@/data/hotel";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const RANGE_OPTIONS: Array<{ value: CampaignRangeKey; label: string }> = [
  { value: "this-week", label: "This Week" },
  { value: "last-week", label: "Last Week" },
  { value: "this-month", label: "This Month" },
  { value: "last-month", label: "Last Month" },
  { value: "last-3-months", label: "Last 3 Months" },
];

const chartConfig = {
  visited: {
    label: "Visited",
    color: "var(--chart-primary)",
  },
  booked: {
    label: "Booked",
    color: "color-mix(in oklab, var(--chart-primary) 40%, transparent)",
  },
} satisfies ChartConfig;

export function CampaignOverviewCard() {
  const [range, setRange] = React.useState<CampaignRangeKey>("this-week");
  const current = CAMPAIGN_OVERVIEW_PERIODS[range];

  const stats = [
    { key: "visited" as const, value: current.visited },
    { key: "booked" as const, value: current.booked },
  ];

  const handleDownload = () => {
    const header = "Date,Visited,Booked";
    const rows = current.chartData.map(
      (pt) => `${pt.date},${pt.visited},${pt.booked}`
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `campaign-overview-${range}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Campaign overview report downloaded.");
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Campaign Overview</CardTitle>
        <CardDescription>
          Visits and bookings from active campaigns
        </CardDescription>
        <CardAction className="flex gap-2">
          <Select
            items={RANGE_OPTIONS}
            value={range}
            onValueChange={(val) => {
              if (val) setRange(val as CampaignRangeKey);
            }}
          >
            <SelectTrigger aria-label="Select campaign date range">
              <CalendarIcon />
              <div className="hidden lg:flex">
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              <SelectGroup>
                {RANGE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" onClick={handleDownload}>
            <span className="sr-only">Download report</span>
            <Download />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
          {stats.map((stat) => (
            <div key={stat.key} className="space-y-0.5">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: chartConfig[stat.key].color }}
                />
                {chartConfig[stat.key].label}
              </p>
              <p className="font-display text-xl tabular-nums">
                {stat.value.toLocaleString("en-US")}
              </p>
            </div>
          ))}
          <p className="ms-auto text-xs text-muted-foreground">
            <span className="font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +{current.performanceChange}%
            </span>{" "}
            vs previous period
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-52 w-full flex-1"
        >
          <AreaChart data={current.chartData} margin={{ left: 0, right: 0 }}>
            <defs>
              <linearGradient
                id="fill-hotel-visited"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--color-visited)"
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-visited)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tickMargin={8} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              type="monotone"
              dataKey="visited"
              stroke="var(--color-visited)"
              strokeWidth={1.5}
              fill="url(#fill-hotel-visited)"
            />
            <Area
              type="monotone"
              dataKey="booked"
              stroke="var(--color-booked)"
              strokeWidth={1.5}
              fill="none"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
