import { DollarSign, Repeat, TrendingUp, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { ECOMMERCE_KPI_STATS, type EcommerceKpiStat } from "@/data/ecommerce";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ICON_MAP: Record<
  EcommerceKpiStat["icon"],
  React.ComponentType<{ className?: string }>
> = {
  dollar: DollarSign,
  repeat: Repeat,
  users: Users,
  trending: TrendingUp,
};

export function EcommerceStatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {ECOMMERCE_KPI_STATS.map((stat) => {
        const Icon = ICON_MAP[stat.icon];
        return (
          <Card key={stat.title}>
            <CardHeader>
              <CardTitle className="font-normal text-muted-foreground">
                {stat.title}
              </CardTitle>
              <CardAction>
                <Icon className="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="font-display text-2xl tabular-nums">{stat.value}</p>
              <p className="text-xs text-muted-foreground">
                <span
                  className={cn(
                    "font-medium tabular-nums",
                    stat.positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  )}
                >
                  {stat.change}
                </span>{" "}
                vs last month
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
