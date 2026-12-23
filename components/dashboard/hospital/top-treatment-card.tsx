"use client";

import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import {
  TOP_TREATMENTS,
  TOP_TREATMENT_DELTA,
  TOP_TREATMENT_TOTAL,
} from "@/data/hospital";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const totalSegmentCount = TOP_TREATMENTS.reduce(
  (sum, item) => sum + item.patientCount,
  0
);

export function TopTreatmentCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Top Treatment</CardTitle>
        <CardDescription>
          Patients and recovery rate by treatment
        </CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="outline"
            onClick={() => toast.info("Showing full treatment analytics.")}
          >
            Details <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl tabular-nums">
              {TOP_TREATMENT_TOTAL.toLocaleString("en-US")}
            </span>
            <span className="text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
              +{TOP_TREATMENT_DELTA}
            </span>
          </div>
          <p className="text-muted-foreground text-xs">
            patients treated vs last month
          </p>
        </div>

        <div className="flex h-2 w-full gap-1">
          {TOP_TREATMENTS.map((item) => (
            <div
              key={item.name}
              className={`h-full rounded-full ${item.colorClass}`}
              style={{
                width: `${(item.patientCount / totalSegmentCount) * 100}%`,
              }}
            />
          ))}
        </div>

        <ul className="divide-y">
          {TOP_TREATMENTS.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2 py-2.5 text-sm last:pb-0"
            >
              <span
                className={`size-2 shrink-0 rounded-full ${item.colorClass}`}
              />
              <span className="min-w-0 flex-1 truncate">{item.name}</span>
              <span className="text-muted-foreground text-xs tabular-nums">
                {item.patientCount} patients
              </span>
              <span className="w-10 text-end font-medium tabular-nums">
                {item.percentage}%
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
