import { Award, Briefcase, DollarSign, FileClock } from "lucide-react";
import { cn } from "@/lib/utils";
import { PM_KPI_CARDS, type PmKpiCard } from "@/data/projects";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ICON_MAP: Record<PmKpiCard["icon"], typeof DollarSign> = {
  "dollar-sign": DollarSign,
  briefcase: Briefcase,
  award: Award,
  "file-clock": FileClock,
};

export function PmStatCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PM_KPI_CARDS.map((card) => {
        const Icon = ICON_MAP[card.icon];
        return (
          <Card key={card.id}>
            <CardHeader>
              <CardTitle className="font-normal text-muted-foreground">
                {card.label}
              </CardTitle>
              <CardAction>
                <Icon className="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="font-display text-2xl tabular-nums">{card.value}</p>
              <p className="text-xs text-muted-foreground">
                <span
                  className={cn(
                    "font-medium tabular-nums",
                    card.positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  )}
                >
                  {card.change}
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
