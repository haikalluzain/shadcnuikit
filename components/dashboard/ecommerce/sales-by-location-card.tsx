"use client";

import { FolderUp } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ECOMMERCE_SALES_BY_LOCATION } from "@/data/ecommerce";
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

const MAX_VALUE = Math.max(...ECOMMERCE_SALES_BY_LOCATION.map((d) => d.value));

function formatCompactCurrency(val: number) {
  return val >= 1_000_000
    ? `$${(val / 1_000_000).toFixed(2)}M`
    : `$${Math.round(val / 1_000)}K`;
}

export function EcommerceSalesByLocationCard() {
  const handleExport = (kind: "Excel" | "PDF") => {
    toast.success(`Exported Sales by Location (${kind}).`);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sales by Location</CardTitle>
        <CardDescription>Income in the last 28 days</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button type="button" variant="outline" />}
            >
              <FolderUp />
              <span className="hidden lg:inline">Export</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => handleExport("Excel")}>
                  Excel
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport("PDF")}>
                  PDF
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col justify-between gap-2">
          {ECOMMERCE_SALES_BY_LOCATION.map((item) => (
            <li
              key={item.country}
              className="relative flex h-9 items-center overflow-hidden rounded-md bg-muted/50"
            >
              <div
                className="absolute inset-y-0 start-0 rounded-md"
                style={{
                  width: `${(item.value / MAX_VALUE) * 100}%`,
                  backgroundColor:
                    "color-mix(in oklab, var(--primary) 12%, transparent)",
                }}
              />
              <div className="relative flex w-full items-baseline justify-between gap-2 px-3 text-sm">
                <span className="truncate font-medium">{item.country}</span>
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span>{formatCompactCurrency(item.value)}</span>
                  <span
                    className={cn(
                      "w-12 text-right text-xs",
                      item.change > 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    )}
                  >
                    {item.change > 0 ? "+" : ""}
                    {item.change}%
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
