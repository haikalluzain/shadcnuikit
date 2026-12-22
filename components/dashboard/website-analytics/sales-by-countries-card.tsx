"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ANALYTICS_COUNTRY_SALES } from "@/data/website-analytics";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AnalyticsSalesByCountriesCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sales by Countries</CardTitle>
        <CardDescription>Last 28 days</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            render={<Link href="/dashboard/sales" />}
            nativeButton={false}
          >
            View all <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex-1">
        <ul className="flex h-full flex-col justify-between divide-y">
          {ANALYTICS_COUNTRY_SALES.map((item) => {
            const positive = item.change > 0;
            return (
              <li
                key={item.code}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/flags/${item.code}.svg`}
                  alt={item.country}
                  className="size-8 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.country}</p>
                  <p className="text-xs text-muted-foreground">
                    <span
                      className={cn(
                        "font-medium tabular-nums",
                        positive
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      )}
                    >
                      {positive ? "+" : ""}
                      {item.change}%
                    </span>{" "}
                    vs last month
                  </p>
                </div>
                <span className="text-sm font-medium tabular-nums">
                  {item.amount}
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
