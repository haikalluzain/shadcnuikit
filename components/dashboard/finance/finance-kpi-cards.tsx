"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { Bar, BarChart } from "recharts";
import { toast } from "sonner";
import { PENDING_INVOICE_BARS } from "@/data/finance";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const invoiceChartConfig = {
  desktop: {
    label: "Invoices",
    color: "color-mix(in oklab, var(--primary) 30%, transparent)",
  },
} satisfies ChartConfig;

function DeltaText({
  value,
  good,
  label = "vs last month",
}: {
  value: number;
  good: boolean;
  label?: string;
}) {
  return (
    <p className="text-muted-foreground text-xs">
      <span
        className={cn(
          "font-medium tabular-nums",
          good
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-red-600 dark:text-red-400"
        )}
      >
        {value > 0 ? "+" : ""}
        {value}%
      </span>{" "}
      {label}
    </p>
  );
}

function MetricCard({
  title,
  value,
  children,
}: {
  title: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-muted-foreground font-normal">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-1">
        <p className="font-display text-2xl tabular-nums">{value}</p>
        {children}
      </CardContent>
    </Card>
  );
}

export function FinanceKpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
      <MetricCard title="My balance" value="$125,430">
        <DeltaText value={12.5} good />
        <div className="mt-auto flex gap-2 pt-3">
          <Button
            type="button"
            className="grow"
            onClick={() => toast.success("Transfer flow initiated.")}
          >
            <ArrowUp />
            Transfer
          </Button>
          <Button
            type="button"
            variant="outline"
            className="grow"
            onClick={() => toast.info("Payment request link copied.")}
          >
            <ArrowDown />
            Request
          </Button>
        </div>
      </MetricCard>

      <MetricCard title="Net profit" value="$38,700">
        <DeltaText value={8.5} good />
        <p className="text-muted-foreground mt-auto pt-3 text-xs">
          Margin{" "}
          <span className="text-foreground font-medium tabular-nums">
            42.1%
          </span>{" "}
          of total income
        </p>
      </MetricCard>

      <MetricCard title="Expenses" value="$26,450">
        <DeltaText value={-5.5} good />
        <p className="text-muted-foreground mt-auto pt-3 text-xs">
          Budget{" "}
          <span className="text-foreground font-medium tabular-nums">
            $30,000
          </span>{" "}
          · 88% used
        </p>
      </MetricCard>

      <MetricCard title="Pending invoices" value="$3,200">
        <p className="text-xs font-medium text-red-600 dark:text-red-400">
          3 overdue invoices
        </p>
        <ChartContainer
          config={invoiceChartConfig}
          className="mt-auto aspect-auto h-10 w-full pt-2"
        >
          <BarChart
            accessibilityLayer
            data={PENDING_INVOICE_BARS}
            margin={{ top: 0, left: 0, right: 0, bottom: 0 }}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              dataKey="desktop"
              fill="var(--color-desktop)"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </MetricCard>
    </div>
  );
}
