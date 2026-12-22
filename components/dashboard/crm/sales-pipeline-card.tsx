"use client";

import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { CRM_PIPELINE_STAGES } from "@/data/crm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const totalValue = CRM_PIPELINE_STAGES.reduce(
  (sum, stage) => sum + stage.value,
  0
);
const totalCount = CRM_PIPELINE_STAGES.reduce(
  (sum, stage) => sum + stage.count,
  0
);

export function CrmSalesPipelineCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-1.5">
          Sales Pipeline
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                render={
                  <span
                    tabIndex={0}
                    className="inline-flex cursor-default items-center text-muted-foreground"
                  />
                }
              >
                <Info className="size-3.5" />
              </TooltipTrigger>
              <TooltipContent>Current deals in your sales pipeline.</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <TooltipProvider>
          <div className="mb-6 flex h-4 w-full overflow-hidden rounded-full">
            {CRM_PIPELINE_STAGES.map((stage) => (
              <Tooltip key={stage.id}>
                <TooltipTrigger
                  render={
                    <div
                      className={cn(stage.color, "h-full")}
                      style={{ width: `${(stage.value / totalValue) * 100}%` }}
                    />
                  }
                />
                <TooltipContent>
                  <div className="text-sm">
                    <p className="font-medium">{stage.name}</p>
                    <p className="text-xs opacity-80">{stage.count} deals</p>
                    <p className="text-xs opacity-80 tabular-nums">
                      ${stage.value.toLocaleString("en-US")}
                    </p>
                  </div>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>

        <div className="space-y-4">
          {CRM_PIPELINE_STAGES.map((stage) => (
            <div key={stage.id} className="flex items-center gap-4">
              <div className={cn("h-3 w-3 rounded-full", stage.color)} />
              <div className="flex flex-1 items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{stage.name}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {stage.count} deals · ${stage.value.toLocaleString("en-US")}
                  </p>
                </div>
                <div className="flex w-24 items-center gap-2">
                  <Progress
                    value={(stage.count / totalCount) * 100}
                    trackClassName="h-2 bg-muted"
                    indicatorClassName={stage.color}
                  />
                  <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
                    {Math.round((stage.value / totalValue) * 100)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
