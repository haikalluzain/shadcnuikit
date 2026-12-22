"use client";

import { MoreVertical, Triangle } from "lucide-react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";

export function CrmPerformanceOverviewCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Overview</CardTitle>
        <CardDescription>28 Oct - 24 Nov 2026</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Performance options"
                />
              }
            >
              <MoreVertical />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  onClick={() => toast.success("Exported performance report.")}
                >
                  Export report
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.success("Downloaded CRM metrics CSV.")}
                >
                  Download CSV
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => toast.info("CRM performance metrics refreshed.")}
                >
                  Refresh metrics
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex-1 p-0">
        <div className="mx-(--card-spacing) grid border-t sm:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-2 border-b py-4 sm:border-e sm:pe-6 xl:border-b-0">
            <p className="text-sm text-muted-foreground">Target completion</p>
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl tabular-nums">48%</span>
              <span className="text-xs text-muted-foreground">
                of monthly target
              </span>
            </div>
            <Progress value={48} trackClassName="h-1.5 bg-muted" />
          </div>

          <div className="space-y-2 border-b py-4 sm:ps-6 sm:pe-6 xl:border-e xl:border-b-0">
            <p className="text-sm text-muted-foreground">Total customers</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-2xl tabular-nums">1,890</span>
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                +10.4%
                <Triangle className="size-2 fill-current" />
              </span>
            </div>
          </div>

          <div className="space-y-2 border-b py-4 sm:border-e sm:border-b-0 sm:ps-0 sm:pe-6 xl:ps-6">
            <p className="text-sm text-muted-foreground">Total deals</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-2xl tabular-nums">1,300</span>
              <span className="inline-flex items-center gap-1 rounded-md border border-red-500/30 bg-red-500/10 px-1.5 py-0.5 text-xs font-medium text-red-700 tabular-nums dark:text-red-400">
                -0.8%
                <Triangle className="size-2 rotate-180 fill-current" />
              </span>
            </div>
          </div>

          <div className="space-y-2 py-4 sm:ps-6">
            <p className="text-sm text-muted-foreground">Total revenue</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-2xl tabular-nums">
                $435,578
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                +20.1%
                <Triangle className="size-2 fill-current" />
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
