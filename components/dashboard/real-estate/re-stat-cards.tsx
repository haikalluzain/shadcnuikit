import {
  Building2,
  CircleCheckBig,
  DollarSign,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { RealEstateMetric } from "@/data/real-estate";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const METRIC_ICONS = {
  users: Users,
  dollar: DollarSign,
  building: Building2,
  check: CircleCheckBig,
} as const;

export function RealEstateStatCards({
  metrics,
}: {
  metrics: RealEstateMetric[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = METRIC_ICONS[metric.icon];
        return (
          <Card key={metric.label}>
            <CardHeader>
              <CardTitle className="font-normal text-muted-foreground">
                {metric.label}
              </CardTitle>
              <CardAction>
                <Icon className="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="font-display text-2xl tabular-nums">
                {metric.value}
              </p>
              <p className="text-xs text-muted-foreground">
                <span
                  className={cn(
                    "font-medium tabular-nums",
                    metric.positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  )}
                >
                  {metric.change > 0 ? `+${metric.change}` : metric.change}%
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
