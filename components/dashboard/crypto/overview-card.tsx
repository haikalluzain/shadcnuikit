"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Area, AreaChart, YAxis } from "recharts";
import { getCryptoHistory } from "@/data/crypto";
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

const sparklineData = getCryptoHistory("1M");

const chartConfig = {
  value: {
    label: "Balance",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

export function CryptoOverviewCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Overview</CardTitle>
        <CardDescription>Your crypto portfolio</CardDescription>
        <CardAction>
          <Button
            nativeButton={false}
            render={<Link href="#crypto-trading" />}
          >
            Buy
            <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 p-0">
        <div className="space-y-0.5 px-(--card-spacing)">
          <p className="font-display text-3xl tabular-nums">$46,200</p>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              +11.6%
            </span>{" "}
            current balance vs last month
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-16 w-full flex-1"
        >
          <AreaChart
            data={sparklineData}
            margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
          >
            <defs>
              <linearGradient
                id="fill-crypto-balance"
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
            <YAxis hide domain={["dataMin - 400", "dataMax + 200"]} />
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
                      <span className="text-muted-foreground">Balance</span>
                      <span className="font-mono font-medium text-foreground tabular-nums">
                        ${Number(value).toLocaleString("en-US")}
                      </span>
                    </div>
                  )}
                />
              }
            />
            <Area
              dataKey="value"
              type="monotone"
              stroke="var(--color-value)"
              strokeWidth={1.5}
              fill="url(#fill-crypto-balance)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>

        <dl className="grid grid-cols-3 border-t">
          <div className="space-y-0.5 border-e px-(--card-spacing) py-4">
            <dt className="text-xs text-muted-foreground">Transactions</dt>
            <dd className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="font-display text-lg tabular-nums">150</span>
            </dd>
          </div>
          <div className="space-y-0.5 border-e px-(--card-spacing) py-4">
            <dt className="text-xs text-muted-foreground">Wallets</dt>
            <dd className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="font-display text-lg tabular-nums">5</span>
            </dd>
          </div>
          <div className="space-y-0.5 px-(--card-spacing) py-4">
            <dt className="text-xs text-muted-foreground">USDT</dt>
            <dd className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="font-display text-lg tabular-nums">
                4,620,910
              </span>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                +12%
              </span>
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
