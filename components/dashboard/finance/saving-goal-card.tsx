"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function SavingGoalCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Saving Goal</CardTitle>
        <CardDescription>Emergency fund, due Dec 31</CardDescription>
        <CardAction>
          <Button
            type="button"
            variant="outline"
            onClick={() => toast.info("Opened Saving Goal breakdown report.")}
          >
            View report
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="flex items-baseline gap-1.5">
            <span className="font-display text-3xl tabular-nums">$1,052.98</span>
            <span className="text-muted-foreground text-xs">of $1,200</span>
          </p>
          <span className="text-muted-foreground text-xs tabular-nums">
            88%
          </span>
        </div>

        <Progress value={88} trackClassName="h-1.5 bg-muted" />
      </CardContent>
    </Card>
  );
}
