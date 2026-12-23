"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  MousePointerClick,
  Percent,
  Plus,
  ShoppingBag,
  Target,
} from "lucide-react";
import {
  TODAY,
  clicksIn,
  conversionsIn,
  dailySeries,
  earned,
  money,
  number,
  percent,
  periodRanges,
  shiftDays,
  type DateRange,
  type PeriodKey,
} from "@/data/affiliate";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

function periodMetrics(range: DateRange) {
  const clicks = clicksIn(range);
  const valid = conversionsIn(range).filter((c) => c.status !== "rejected");
  const commission = earned(valid);
  return {
    commission,
    clicks,
    conversions: valid.length,
    rate: clicks ? valid.length / clicks : 0,
    epc: clicks ? commission / clicks : 0,
  };
}

const SPARK_SERIES = dailySeries({
  from: shiftDays(TODAY, -14),
  to: shiftDays(TODAY, -1),
});

function Sparkline({ values, label }: { values: number[]; label: string }) {
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const pts = values.map<[number, number]>((v, idx) => [
    (idx / Math.max(1, values.length - 1)) * 120,
    33 - ((v - min) / span) * 30,
  ]);
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const [lastX, lastY] = pts[pts.length - 1];
  const gradId = `spark-${label.replace(/\W/g, "")}`;

  return (
    <svg
      viewBox="0 0 120 36"
      className="h-9 w-full max-w-32 justify-self-end"
      preserveAspectRatio="none"
      role="img"
      aria-label={`${label}, 14-day trend`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.18} />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={`0,36 ${line} 120,36`} fill={`url(#${gradId})`} />
      <polyline
        points={line}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={lastX} cy={lastY} r={2.5} fill="var(--primary)" />
    </svg>
  );
}

function ChangeBadge({
  current,
  previous,
}: {
  current: number;
  previous: number;
}) {
  if (!previous) return null;
  const delta = (current - previous) / previous;
  const positive = delta >= 0;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums",
        positive
          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
          : "bg-rose-500/10 text-rose-700 dark:text-rose-400"
      )}
    >
      <Icon className="size-3" />
      {Math.abs(Math.round(delta * 1000) / 10).toFixed(1)}%
    </span>
  );
}

export function OverviewHeader() {
  const [period, setPeriod] = React.useState<PeriodKey>("month");
  const { current, previous, compare } = periodRanges(period);
  const now = periodMetrics(current);
  const prev = periodMetrics(previous);

  const cards = [
    {
      label: "Earnings",
      icon: DollarSign,
      value: money.format(now.commission),
      cur: now.commission,
      prev: prev.commission,
      series: SPARK_SERIES.map((d) => d.commission),
    },
    {
      label: "Clicks",
      icon: MousePointerClick,
      value: number.format(now.clicks),
      cur: now.clicks,
      prev: prev.clicks,
      series: SPARK_SERIES.map((d) => d.clicks),
    },
    {
      label: "Conversions",
      icon: ShoppingBag,
      value: number.format(now.conversions),
      cur: now.conversions,
      prev: prev.conversions,
      series: SPARK_SERIES.map((d) => d.conversions),
    },
    {
      label: "Conversion rate",
      icon: Percent,
      value: percent(now.rate, 2),
      cur: now.rate,
      prev: prev.rate,
      series: SPARK_SERIES.map((d) => (d.clicks ? d.conversions / d.clicks : 0)),
    },
    {
      label: "EPC",
      hint: "Earnings per click",
      icon: Target,
      value: money.format(now.epc),
      cur: now.epc,
      prev: prev.epc,
      series: SPARK_SERIES.map((d) => (d.clicks ? d.commission / d.clicks : 0)),
    },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            Welcome back, Toby
          </h1>
          <p className="text-muted-foreground text-sm">
            Here is how your links are doing. Black Friday week is live.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tabs
            value={period}
            onValueChange={(value) => setPeriod(value as PeriodKey)}
          >
            <TabsList>
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="week">7 days</TabsTrigger>
              <TabsTrigger value="month">This month</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button
            nativeButton={false}
            render={<Link href="/dashboard/affiliate/links?new=1" />}
          >
            <Plus />
            New link
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.label}
              className={cn(
                "gap-3 p-4",
                index === cards.length - 1 && "col-span-2 md:col-span-1"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-muted-foreground flex min-w-0 items-center gap-2 text-sm"
                  title={card.hint}
                >
                  <span className="bg-muted text-foreground flex size-7 shrink-0 items-center justify-center rounded-full">
                    <Icon className="size-3.5" />
                  </span>
                  <span className="truncate">{card.label}</span>
                </span>
                <ChangeBadge current={card.cur} previous={card.prev} />
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(44px,36%)] items-end gap-2">
                <div className="min-w-0">
                  <p className="font-display text-2xl tabular-nums">
                    {card.value}
                  </p>
                  <p className="text-muted-foreground truncate text-xs">
                    {compare}
                  </p>
                </div>
                <Sparkline values={card.series} label={card.label} />
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
