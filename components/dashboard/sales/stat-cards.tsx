"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Receipt,
  TrendingUp,
  Triangle,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SALES_KPI_ITEMS } from "@/data/sales";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const KPI_ICONS = {
  balance: Wallet,
  income: TrendingUp,
  expense: Receipt,
  tax: Landmark,
} as const;

export function SalesStatCards() {
  return (
    <div className="grid h-full auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2">
      {SALES_KPI_ITEMS.map((item) => {
        const Icon = KPI_ICONS[item.id as keyof typeof KPI_ICONS] ?? Wallet;
        return (
          <Card key={item.id}>
            <CardHeader>
              <CardTitle className="font-normal text-muted-foreground">
                {item.label}
              </CardTitle>
              <CardAction>
                <span className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground">
                  <Icon className="size-4" />
                </span>
              </CardAction>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col justify-end gap-2">
              <p className="font-display text-2xl tabular-nums">{item.value}</p>
              <div className="flex items-center justify-between gap-2 text-xs">
                <p className="flex items-center gap-1 text-muted-foreground">
                  <Triangle
                    className={cn(
                      "size-2 fill-current",
                      item.positive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "rotate-180 text-red-600 dark:text-red-400"
                    )}
                  />
                  <span
                    className={cn(
                      "font-medium tabular-nums",
                      item.positive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    )}
                  >
                    {item.change}
                  </span>
                  vs last month
                </p>
                <Link
                  href="/dashboard/pages/orders"
                  className="inline-flex items-center gap-0.5 whitespace-nowrap text-muted-foreground hover:text-foreground"
                >
                  View details
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
