"use client";

import * as React from "react";
import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const TOTAL_BARS = 30;
const LISTED_COUNT = 823;
const SOLD_COUNT = 409;
const TOTAL_PROPERTIES = LISTED_COUNT + SOLD_COUNT;
const LISTED_BARS = Math.round((LISTED_COUNT / TOTAL_PROPERTIES) * TOTAL_BARS);

export function PropertyOverviewCard() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Property Overview</CardTitle>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="More options"
                />
              }
            >
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => toast.info("Opening full property overview.")}
              >
                View full report
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.success("Property summary downloaded.")}
              >
                Download summary
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => toast.info("Period filter updated.")}
              >
                Adjust period
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-end gap-2">
          <p className="text-3xl leading-none font-semibold">
            {TOTAL_PROPERTIES.toLocaleString("en-US")}
          </p>
          <p className="mb-1 text-sm leading-none text-muted-foreground">
            Total Property
          </p>
        </div>

        <div className="grid grid-cols-30 gap-1.5" role="img" aria-label="67% listed, 33% sold">
          {Array.from({ length: TOTAL_BARS }, (_, idx) => (
            <div
              key={idx}
              className="h-10 rounded-sm transition-[opacity,transform] duration-300 ease-out"
              style={{
                backgroundColor:
                  idx < LISTED_BARS ? "rgb(22 163 74)" : "rgb(22 101 52)",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "scaleY(1)" : "scaleY(0.25)",
                transitionDelay: `${idx * 25}ms`,
              }}
            />
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 rounded-md bg-muted p-4">
            <span className="size-2 rounded-full bg-green-600" />
            <p className="text-sm font-medium">Listed Property</p>
            <p className="ms-auto text-sm text-muted-foreground">
              {LISTED_COUNT}
            </p>
            <Badge variant="success">65%</Badge>
          </div>
          <div className="flex items-center gap-2 rounded-md bg-muted p-4">
            <span className="size-2 rounded-full bg-green-800" />
            <p className="text-sm font-medium">Property Sold</p>
            <p className="ms-auto text-sm text-muted-foreground">
              {SOLD_COUNT}
            </p>
            <Badge variant="success">35%</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
