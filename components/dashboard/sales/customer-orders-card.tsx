"use client";

import Link from "next/link";
import { ArrowUpRight, MoreHorizontal } from "lucide-react";
import { Area, ComposedChart, XAxis } from "recharts";
import { toast } from "sonner";
import { SALES_CUSTOMER_ORDERS } from "@/data/sales";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const chartConfig = {
  orders: {
    label: "Orders",
    color: "var(--chart-primary)",
  },
} satisfies ChartConfig;

const DEFAULT_HIGHLIGHT_INDEX = SALES_CUSTOMER_ORDERS.findIndex(
  (point) => point.month === "Oct"
);

function OrderHighlightCursor({
  points,
  height,
}: {
  points?: Array<{ x: number; y: number }>;
  height?: number;
}) {
  if (!points?.length) return null;
  const topY = points[0]!.y;
  const bottomY = points[1]?.y ?? topY + (height ?? 0);
  return (
    <rect
      x={points[0]!.x - 14}
      y={topY}
      width={28}
      height={Math.max(bottomY - topY, 0)}
      rx={6}
      fill="color-mix(in oklab, var(--chart-primary) 10%, transparent)"
    />
  );
}

export function SalesCustomerOrdersCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Customer Orders</CardTitle>
        <CardDescription>1 Jan - 12 Dec 2026</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Order options"
                />
              }
            >
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  render={<Link href="/dashboard/pages/orders" />}
                >
                  View all orders
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported Customer Orders CSV.")}
                >
                  Export
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="space-y-1">
          <p className="font-display text-3xl tabular-nums">45,637</p>
          <p className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-0.5 font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +9.4% <ArrowUpRight className="size-3" />
            </span>
            <span className="text-muted-foreground tabular-nums">
              +245 this month
            </span>
          </p>
        </div>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-44 w-full flex-1"
        >
          <ComposedChart
            data={SALES_CUSTOMER_ORDERS}
            margin={{ top: 8, left: 14, right: 14, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fill-sales-orders" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-orders)"
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-orders)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={<OrderHighlightCursor />}
              defaultIndex={DEFAULT_HIGHLIGHT_INDEX}
              content={<ChartTooltipContent hideLabel indicator="dot" nameKey="orders" />}
            />
            <Area
              dataKey="orders"
              type="monotone"
              stroke="var(--color-orders)"
              strokeWidth={1.5}
              fill="url(#fill-sales-orders)"
              activeDot={{ r: 4 }}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
