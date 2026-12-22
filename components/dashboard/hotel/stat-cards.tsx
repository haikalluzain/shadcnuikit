import { Clock, DollarSign, LogOut, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { HOTEL_KPI_CARDS, type HotelKpiCard } from "@/data/hotel";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ICON_MAP: Record<HotelKpiCard["icon"], typeof Clock> = {
  clock: Clock,
  "log-out": LogOut,
  users: Users,
  "dollar-sign": DollarSign,
};

export function HotelStatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {HOTEL_KPI_CARDS.map((item) => {
        const Icon = ICON_MAP[item.icon];
        return (
          <Card key={item.id}>
            <CardHeader>
              <CardTitle className="font-normal text-muted-foreground">
                {item.label}
              </CardTitle>
              <CardAction>
                <Icon className="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="font-display text-2xl tabular-nums">{item.value}</p>
              <p className="text-xs text-muted-foreground">
                <span
                  className={cn(
                    "font-medium tabular-nums",
                    item.positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  )}
                >
                  {item.change}
                </span>{" "}
                {item.subtitle}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
