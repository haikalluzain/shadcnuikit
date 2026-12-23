"use client";

import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { INCOME_SOURCES } from "@/data/finance";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const totalIncome = INCOME_SOURCES.reduce((sum, item) => sum + item.amount, 0);

export function IncomeSourcesCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Income Sources</CardTitle>
        <CardDescription>Total income this month</CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="outline"
            onClick={() => toast.info("Showing income source breakdown.")}
          >
            Details <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl tabular-nums">
              ${totalIncome.toLocaleString("en-US")}
            </span>
            <span className="text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +15.5%
            </span>
          </div>
          <p className="text-muted-foreground text-xs">vs last month</p>
        </div>

        <div className="flex h-2 w-full gap-1">
          {INCOME_SOURCES.map((item) => (
            <div
              key={item.name}
              className="h-full rounded-full"
              style={{
                width: `${(item.amount / totalIncome) * 100}%`,
                backgroundColor: item.color,
              }}
            />
          ))}
        </div>

        <ul className="divide-y">
          {INCOME_SOURCES.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2 py-3 text-sm last:pb-0"
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="flex-1">{item.name}</span>
              <span className="text-muted-foreground text-xs tabular-nums">
                {Math.round((item.amount / totalIncome) * 100)}%
              </span>
              <span className="w-20 text-end font-medium tabular-nums">
                ${item.amount.toLocaleString("en-US")}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
