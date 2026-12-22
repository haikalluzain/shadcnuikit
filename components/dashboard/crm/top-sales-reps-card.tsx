"use client";

import Link from "next/link";
import { CRM_TOP_SALES_REPS } from "@/data/crm";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const MAX_REVENUE = Math.max(
  ...CRM_TOP_SALES_REPS.map((rep) => rep.revenue)
);

export function CrmTopSalesRepsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Top Sales Reps</CardTitle>
        <CardDescription>Closed deals this month</CardDescription>
        <CardAction>
          <Button
            variant="outline"
            render={<Link href="/dashboard/pages/users" />}
            nativeButton={false}
          >
            View all
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <ul className="divide-y">
          {CRM_TOP_SALES_REPS.map((rep, idx) => (
            <li
              key={rep.id}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="w-4 text-xs text-muted-foreground tabular-nums">
                {idx + 1}
              </span>
              <Avatar className="size-8">
                <AvatarFallback className="text-xs">
                  {rep.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-sm font-medium">{rep.name}</p>
                  <p className="text-sm font-medium tabular-nums">
                    {currencyFormatter.format(rep.revenue)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{
                        width: `${(rep.revenue / MAX_REVENUE) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="shrink-0 text-right text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                    {rep.deals} deals
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
