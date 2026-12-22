"use client";

import { Triangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ANALYTICS_TOP_STATS } from "@/data/website-analytics";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AnalyticsStatCards() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {ANALYTICS_TOP_STATS.map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardTitle className="font-normal text-muted-foreground">
              {stat.label}
            </CardTitle>
            <CardAction>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium tabular-nums",
                  stat.positive
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400"
                )}
              >
                <span className="sr-only">
                  {stat.positive ? "Increased" : "Decreased"} by{" "}
                </span>
                {stat.change}
                <Triangle
                  className={cn(
                    "size-2 fill-current",
                    !stat.positive && "rotate-180"
                  )}
                />
              </span>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="font-display text-2xl tabular-nums">{stat.value}</p>
            <p className="text-xs text-muted-foreground">vs last week</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
