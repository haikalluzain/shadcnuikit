import { TrendingUp } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ORDERS_SHARE = 62.2;
const VISITS_SHARE = 25.5;
const TOTAL_SHARE = ORDERS_SHARE + VISITS_SHARE;

export function SalesOverviewCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sales Overview</CardTitle>
        <CardAction>
          <TrendingUp className="size-4 text-emerald-600 dark:text-emerald-400" />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-0.5">
          <p className="font-display text-2xl tabular-nums">$42.5K</p>
          <p className="text-xs text-muted-foreground">total sales this month</p>
        </div>

        <div className="space-y-3">
          <div className="flex h-2 gap-1">
            <span
              className="rounded-full"
              style={{
                width: `${(ORDERS_SHARE / TOTAL_SHARE) * 100}%`,
                backgroundColor: "var(--chart-primary)",
              }}
            />
            <span
              className="rounded-full"
              style={{
                width: `${(VISITS_SHARE / TOTAL_SHARE) * 100}%`,
                backgroundColor:
                  "color-mix(in oklab, var(--chart-primary) 25%, transparent)",
              }}
            />
          </div>

          <div className="flex justify-between text-sm">
            <span className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: "var(--chart-primary)" }}
              />
              <span className="text-muted-foreground">Orders</span>
              <span className="font-medium tabular-nums">{ORDERS_SHARE}%</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{
                  backgroundColor:
                    "color-mix(in oklab, var(--chart-primary) 25%, transparent)",
                }}
              />
              <span className="text-muted-foreground">Visits</span>
              <span className="font-medium tabular-nums">{VISITS_SHARE}%</span>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
