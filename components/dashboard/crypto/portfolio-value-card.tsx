"use client";

import * as React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import {
  CRYPTO_COST_BASIS,
  CRYPTO_CURRENT_VALUE,
  CRYPTO_RANGES,
  getCryptoChangePct,
  getCryptoHistory,
  PORTFOLIO_RANGE_STATS,
  type CryptoRangeKey,
} from "@/data/crypto";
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
  value: {
    label: "Value",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

function formatUsd(val: number) {
  return `$${Math.round(val).toLocaleString("en-US")}`;
}

export function PortfolioValueCard() {
  const [range, setRange] = React.useState<CryptoRangeKey>("1M");
  const history = getCryptoHistory(range);
  const changePct = getCryptoChangePct(range);
  const unrealizedGains = CRYPTO_CURRENT_VALUE - CRYPTO_COST_BASIS;
  const isPositive = changePct >= 0;

  return (
    <Card id="crypto-portfolio" className="h-full">
      <CardHeader>
        <CardTitle>Portfolio Value</CardTitle>
        <CardDescription>Total value across all wallets</CardDescription>
        <CardAction>
          <Tabs
            value={range}
            onValueChange={(val) => {
              if (val) setRange(String(val) as CryptoRangeKey);
            }}
          >
            <TabsList>
              {CRYPTO_RANGES.map((r) => (
                <TabsTrigger key={r.value} value={r.value}>
                  {r.value}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col p-0">
        <div className="flex flex-1 flex-col gap-4 px-(--card-spacing) pb-4">
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl tabular-nums">
                {formatUsd(CRYPTO_CURRENT_VALUE)}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 text-xs font-medium tabular-nums",
                  isPositive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                )}
              >
                {isPositive ? (
                  <ArrowUp className="size-3" />
                ) : (
                  <ArrowDown className="size-3" />
                )}
                {isPositive ? "+" : ""}
                {changePct.toFixed(2)}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground tabular-nums">
              Cost basis{" "}
              <span className="font-medium text-foreground">
                {formatUsd(CRYPTO_COST_BASIS)}
              </span>
              <span className="mx-1.5">·</span>
              Unrealized gains{" "}
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                +{formatUsd(unrealizedGains)}
              </span>
            </p>
          </div>

          <ChartContainer
            config={chartConfig}
            className="aspect-auto min-h-52 w-full flex-1"
          >
            <AreaChart
              data={history}
              margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient
                  id="fill-crypto-portfolio"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--color-value)"
                    stopOpacity={0.12}
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--color-value)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={40}
              />
              <YAxis
                orientation="right"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={56}
                domain={["auto", "auto"]}
                tickFormatter={(val: number) =>
                  `$${(val / 1000).toFixed(val % 1000 !== 0 ? 1 : 0)}K`
                }
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="dot"
                    labelFormatter={(_, payload) =>
                      String(payload?.[0]?.payload?.date ?? "")
                    }
                    formatter={(value) => (
                      <div className="flex w-full items-center justify-between gap-4">
                        <span className="text-muted-foreground">Value</span>
                        <span className="font-mono font-medium text-foreground tabular-nums">
                          {formatUsd(Number(value))}
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <Area
                dataKey="value"
                type="linear"
                stroke="var(--color-value)"
                strokeWidth={1.5}
                fill="url(#fill-crypto-portfolio)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ChartContainer>
        </div>

        <dl className="grid grid-cols-3 border-t md:grid-cols-6">
          {PORTFOLIO_RANGE_STATS[range].map((stat, idx) => (
            <div
              key={stat.label}
              className={cn(
                "space-y-1 px-(--card-spacing) py-4",
                idx % 3 !== 2 && "border-e",
                idx < 3 && "border-b md:border-b-0",
                idx === 2 && "md:border-e",
                idx === 5 && "md:border-e-0"
              )}
            >
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
              <dd className="font-display text-lg tabular-nums">
                {formatUsd(stat.value)}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
