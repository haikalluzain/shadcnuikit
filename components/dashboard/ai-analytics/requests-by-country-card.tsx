"use client";

import { EllipsisIcon } from "lucide-react";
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
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { COUNTRY_REQUESTS } from "@/data/ai-analytics";

const MAX_REQUESTS = Math.max(...COUNTRY_REQUESTS.map((item) => item.requests));

export function RequestsByCountryCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Requests</CardTitle>
        <CardDescription>By country, last 28 days</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon-sm" aria-label="More options" />
              }
            >
              <EllipsisIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => toast.info("Showing all 5 active regions")}
              >
                View All
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.success("Exported country breakdown CSV")}
              >
                Export
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <ul className="flex flex-1 flex-col justify-between gap-2">
          {COUNTRY_REQUESTS.map((country) => (
            <li
              key={country.code}
              className="bg-muted/50 relative flex h-9 items-center overflow-hidden rounded-md"
            >
              <div
                className="absolute inset-y-0 start-0 rounded-md"
                style={{
                  width: `${(country.requests / MAX_REQUESTS) * 100}%`,
                  backgroundColor:
                    "color-mix(in oklab, var(--chart-primary) 12%, transparent)",
                }}
              />
              <div className="relative flex w-full items-center gap-2.5 px-3 text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/flags/${country.code.toLowerCase()}.svg`}
                  alt={country.name}
                  className="h-3.5 w-5 shrink-0 rounded-xs object-cover"
                />
                <span className="truncate font-medium">{country.name}</span>
                <span className="ms-auto tabular-nums">
                  {country.requests.toLocaleString("en-US")}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
