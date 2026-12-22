import Link from "next/link";
import {
  ArrowUpRight,
  CalendarOff,
  Star,
  Triangle,
  UserCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { HR_KPI_CARDS, type HrKpiCard } from "@/data/hr";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ICON_MAP: Record<HrKpiCard["icon"], typeof Users> = {
  users: Users,
  "user-check": UserCheck,
  "calendar-off": CalendarOff,
  star: Star,
};

export function HrStatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {HR_KPI_CARDS.map((item) => {
        const Icon = ICON_MAP[item.icon];
        return (
          <Card key={item.id}>
            <CardHeader>
              <CardTitle className="font-normal text-muted-foreground">
                {item.label}
              </CardTitle>
              <CardAction>
                <span className="flex size-8 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-4" />
                </span>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-end gap-2">
              <p className="font-display text-2xl tabular-nums">
                {item.value}
                {item.suffix && (
                  <span className="text-base text-muted-foreground">
                    {item.suffix}
                  </span>
                )}
              </p>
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
                  vs last week
                </p>
                <Link
                  href="#all-employees"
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
