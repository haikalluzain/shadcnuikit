"use client";

import * as React from "react";
import {
  ChartArea,
  DollarSign,
  FolderUp,
  HandCoins,
  ReceiptText,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts";
import { toast } from "sonner";
import {
  ANALYTICS_EARNING_BREAKDOWN,
  ANALYTICS_EARNING_DAYS,
} from "@/data/website-analytics";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const TOTAL_WEEK_SALES = ANALYTICS_EARNING_DAYS.reduce(
  (sum, item) => sum + item.sales,
  0
);

const BEST_DAY_INDEX = ANALYTICS_EARNING_DAYS.reduce(
  (bestIdx, item, idx) =>
    item.sales > ANALYTICS_EARNING_DAYS[bestIdx]!.sales ? idx : bestIdx,
  0
);

const chartConfig = {
  sales: {
    label: "Sales",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

const BREAKDOWN_ICONS = {
  earnings: DollarSign,
  profit: ChartArea,
  expense: HandCoins,
  tax: ReceiptText,
} as const;

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function EarningReportsCard() {
  const [activeIndex, setActiveIndex] = React.useState(BEST_DAY_INDEX);
  const currentDay = ANALYTICS_EARNING_DAYS[activeIndex] ?? ANALYTICS_EARNING_DAYS[BEST_DAY_INDEX]!;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Earning Reports</CardTitle>
        <CardDescription>Weekly earnings overview</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="outline" />}
            >
              <FolderUp />
              <span className="hidden lg:inline">Export</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Earning Reports (Excel).")}
                >
                  Excel
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Earning Reports (PDF).")}
                >
                  PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col p-0">
        <div className="flex flex-1 flex-col gap-4 px-(--card-spacing) pb-(--card-spacing)">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-0.5">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl tabular-nums">
                  {currencyFormatter.format(TOTAL_WEEK_SALES)}
                </span>
                <span className="text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
                  +4.2%
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                total this week vs last week
              </p>
            </div>
            <div className="text-end">
              <p className="text-xs text-muted-foreground">
                {activeIndex === BEST_DAY_INDEX ? "Best day" : "Selected day"} ·{" "}
                {currentDay.day}
              </p>
              <p className="text-sm font-medium tabular-nums">
                {currencyFormatter.format(currentDay.sales)}
              </p>
            </div>
          </div>

          <ChartContainer
            config={chartConfig}
            className="aspect-auto min-h-44 w-full flex-1"
          >
            <BarChart
              accessibilityLayer
              data={ANALYTICS_EARNING_DAYS}
              margin={{ left: 0, right: 0, top: 4 }}
              onMouseMove={(state) => {
                if (typeof state?.activeTooltipIndex === "number") {
                  setActiveIndex(state.activeTooltipIndex);
                } else if (state?.activeTooltipIndex != null) {
                  const parsed = Number(state.activeTooltipIndex);
                  if (!Number.isNaN(parsed)) setActiveIndex(parsed);
                }
              }}
              onMouseLeave={() => setActiveIndex(BEST_DAY_INDEX)}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="day"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <Bar dataKey="sales" radius={6} barSize={40}>
                {ANALYTICS_EARNING_DAYS.map((entry, idx) => (
                  <Cell
                    key={entry.day}
                    fill={
                      idx === activeIndex
                        ? "var(--chart-primary)"
                        : "color-mix(in oklab, var(--chart-primary) 14%, transparent)"
                    }
                    className="transition-colors"
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>

        <dl className="grid border-t sm:grid-cols-2 xl:grid-cols-4">
          {ANALYTICS_EARNING_BREAKDOWN.map((item, idx) => {
            const Icon = BREAKDOWN_ICONS[item.id];
            return (
              <div
                key={item.id}
                className={[
                  "space-y-1 px-(--card-spacing) py-4",
                  idx < ANALYTICS_EARNING_BREAKDOWN.length - 1
                    ? "border-b xl:border-b-0"
                    : "",
                  idx === 1 ? "sm:border-b xl:border-b-0" : "",
                  idx === 2 ? "sm:border-b-0" : "",
                  idx % 2 === 0 ? "sm:border-e" : "",
                  idx === 1 ? "xl:border-e" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon className="size-3.5" />
                  {item.label}
                </dt>
                <dd className="font-display text-lg tabular-nums">
                  {currencyFormatter.format(item.value)}
                </dd>
                <dd className="text-xs text-muted-foreground tabular-nums">
                  {item.label === "Earnings"
                    ? "this week"
                    : `${((item.value / 545.69) * 100).toFixed(1)}% of earnings`}
                </dd>
              </div>
            );
          })}
        </dl>
      </CardContent>
    </Card>
  );
}
