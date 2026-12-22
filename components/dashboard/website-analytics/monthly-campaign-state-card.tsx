import {
  CircleAlert,
  Eye,
  Mail,
  MousePointer,
  UserMinus,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ANALYTICS_CAMPAIGN_STATES } from "@/data/website-analytics";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const CAMPAIGN_ICONS = {
  emails: Mail,
  opened: Eye,
  clicked: MousePointer,
  subscribe: UserPlus,
  complaints: CircleAlert,
  unsubscribe: UserMinus,
} as const;

export function MonthlyCampaignStateCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Monthly Campaign State</CardTitle>
        <CardDescription>8.5K social visitors</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <ul className="flex h-full flex-col justify-between divide-y">
          {ANALYTICS_CAMPAIGN_STATES.map((item) => {
            const Icon = CAMPAIGN_ICONS[item.id];
            const positive = item.change > 0;
            return (
              <li
                key={item.id}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-4" />
                </div>
                <p className="text-sm">{item.label}</p>
                <span className="ms-auto text-sm font-medium tabular-nums">
                  {item.count}
                </span>
                <span
                  className={cn(
                    "w-12 text-end text-xs font-medium tabular-nums",
                    positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  )}
                >
                  {positive ? "+" : ""}
                  {item.change}%
                </span>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
