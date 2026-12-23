"use client";

import * as React from "react";
import Link from "next/link";
import { BellOff, Check } from "lucide-react";
import { toast } from "sonner";
import { alertsSeed, clock, type AlertItem } from "@/data/logistics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const SEVERITY_META = {
  critical: { label: "Critical", dot: "bg-rose-500" },
  warning: { label: "Warning", dot: "bg-amber-500" },
  info: { label: "Info", dot: "bg-sky-500" },
} as const;

export function AlertsCard({ className }: { className?: string }) {
  const [alerts, setAlerts] = React.useState<AlertItem[]>(alertsSeed);
  const criticalCount = alerts.filter((a) => a.severity === "critical").length;

  const handleAcknowledge = (id: string) => {
    const previous = alerts;
    const target = alerts.find((a) => a.id === id);
    setAlerts((curr) => curr.filter((a) => a.id !== id));
    toast(`Acknowledged: ${target?.title ?? "Alert"}`, {
      duration: 8000,
      action: {
        label: "Undo",
        onClick: () => setAlerts(previous),
      },
    });
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
        <CardDescription className="tabular-nums">
          {alerts.length === 0
            ? "Nothing needs attention"
            : `${alerts.length} open · ${criticalCount} critical`}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {alerts.length === 0 ? (
          <Empty className="h-full py-6">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <BellOff />
              </EmptyMedia>
              <EmptyTitle>All clear</EmptyTitle>
              <EmptyDescription>
                New alerts from the fleet show up here.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="divide-y">
            {alerts.map((alert) => (
              <li
                key={alert.id}
                className="group flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <span
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
                    SEVERITY_META[alert.severity].dot
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{alert.title}</p>
                  <p className="text-muted-foreground text-xs">
                    {alert.detail}
                    <span className="tabular-nums">
                      {" "}
                      · {clock(alert.at)}
                    </span>
                  </p>
                  {alert.vehicleId && (
                    <Link
                      href={`/dashboard/logistics/live-map?vehicle=${alert.vehicleId}`}
                      className="text-muted-foreground hover:text-foreground text-xs underline-offset-4 hover:underline"
                    >
                      Track {alert.vehicleId}
                    </Link>
                  )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Acknowledge ${alert.title}`}
                  title="Acknowledge"
                  onClick={() => handleAcknowledge(alert.id)}
                >
                  <Check />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
