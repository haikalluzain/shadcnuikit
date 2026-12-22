"use client";

import * as React from "react";
import { ArrowLeftRight, Bell, RefreshCw } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  BASE_EXCHANGE_RATE_SERIES,
  EXCHANGE_CURRENCIES,
} from "@/data/payment";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const chartConfig = {
  rate: {
    label: "Rate",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

const RANGE_DAYS = {
  "7D": 7,
  "30D": 30,
  "90D": 90,
} as const;

type RangeKey = keyof typeof RANGE_DAYS;

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatShortDate(iso: string) {
  const [, month, day] = String(iso).split("-").map(Number);
  return `${MONTHS[(month || 1) - 1]} ${day}`;
}

const CURRENCY_ITEMS = EXCHANGE_CURRENCIES.map((c) => ({
  value: c.value,
  label: `${c.flag} ${c.label}`,
}));

function CurrencySelect({
  value,
  onChange,
  ariaLabel,
}: {
  value: string;
  onChange: (next: string) => void;
  ariaLabel: string;
}) {
  return (
    <Select
      items={CURRENCY_ITEMS}
      value={value}
      onValueChange={(val) => {
        if (val) onChange(val);
      }}
    >
      <SelectTrigger className="w-full" aria-label={ariaLabel}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          {EXCHANGE_CURRENCIES.map((c) => (
            <SelectItem key={c.value} value={c.value}>
              {c.flag} {c.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function ExchangeRatesCard() {
  const [fromCurrency, setFromCurrency] = React.useState("eur");
  const [toCurrency, setToCurrency] = React.useState("usd");
  const [range, setRange] = React.useState<RangeKey>("30D");

  const series = React.useMemo(() => {
    const sliced = BASE_EXCHANGE_RATE_SERIES.slice(-RANGE_DAYS[range]);
    if (fromCurrency === "eur" && toCurrency === "usd") {
      return sliced;
    }
    const fromMeta =
      EXCHANGE_CURRENCIES.find((c) => c.value === fromCurrency) ??
      EXCHANGE_CURRENCIES[0];
    const toMeta =
      EXCHANGE_CURRENCIES.find((c) => c.value === toCurrency) ??
      EXCHANGE_CURRENCIES[1];
    const eurMeta = EXCHANGE_CURRENCIES[0];
    const baseRatio =
      (fromMeta.usdMultiplier / toMeta.usdMultiplier) / eurMeta.usdMultiplier;
    return sliced.map((pt) => ({
      date: pt.date,
      rate: Number((pt.rate * baseRatio).toFixed(4)),
    }));
  }, [fromCurrency, toCurrency, range]);

  const latestRate = series[series.length - 1]?.rate ?? 1.0956;
  const firstRate = series[0]?.rate ?? latestRate;
  const changePct = ((latestRate - firstRate) / firstRate) * 100;

  const getLabel = (val: string) =>
    EXCHANGE_CURRENCIES.find((c) => c.value === val)?.label ?? val.toUpperCase();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Exchange rates</CardTitle>
        <CardDescription>Last updated 11:08 AM</CardDescription>
        <CardAction>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toast.success("Exchange rates refreshed.")}
          >
            <span className="sr-only">Refresh rates</span>
            <RefreshCw />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <CurrencySelect
            value={fromCurrency}
            onChange={setFromCurrency}
            ariaLabel="Source currency"
          />
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0"
            onClick={() => {
              setFromCurrency(toCurrency);
              setToCurrency(fromCurrency);
            }}
          >
            <span className="sr-only">Swap currencies</span>
            <ArrowLeftRight />
          </Button>
          <CurrencySelect
            value={toCurrency}
            onChange={setToCurrency}
            ariaLabel="Target currency"
          />
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">
              1 {getLabel(fromCurrency)} equals
            </p>
            <p className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl tabular-nums">
                {latestRate.toFixed(4)}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {getLabel(toCurrency)}
              </span>
            </p>
            <p
              className={cn(
                "text-xs font-medium tabular-nums",
                changePct >= 0
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-red-600 dark:text-red-400"
              )}
            >
              {changePct >= 0 ? "+" : ""}
              {changePct.toFixed(2)}%
              <span className="ms-1 font-normal text-muted-foreground">
                in {range}
              </span>
            </p>
          </div>
          <Tabs
            value={range}
            onValueChange={(val) => {
              if (val) setRange(String(val) as RangeKey);
            }}
          >
            <TabsList>
              {(Object.keys(RANGE_DAYS) as RangeKey[]).map((key) => (
                <TabsTrigger key={key} value={key}>
                  {key}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <ChartContainer config={chartConfig} className="aspect-auto h-44 w-full">
          <AreaChart
            accessibilityLayer
            data={series}
            margin={{ left: 0, right: 0 }}
          >
            <defs>
              <linearGradient id="fill-fx-rate" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-rate)"
                  stopOpacity={0.15}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-rate)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <YAxis hide domain={["dataMin - 0.005", "dataMax + 0.005"]} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={formatShortDate}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  labelFormatter={(label) => formatShortDate(String(label))}
                />
              }
            />
            <Area
              dataKey="rate"
              type="monotone"
              stroke="var(--color-rate)"
              strokeWidth={1.5}
              fill="url(#fill-fx-rate)"
            />
          </AreaChart>
        </ChartContainer>

        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() =>
              toast.success(
                `Converted 100 ${getLabel(fromCurrency)} to ${(100 * latestRate).toFixed(2)} ${getLabel(toCurrency)}`
              )
            }
          >
            <ArrowLeftRight />
            Convert
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.info(
                `Rate alert enabled for ${getLabel(fromCurrency)}/${getLabel(toCurrency)}`
              )
            }
          >
            <Bell />
            Rate alerts
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
