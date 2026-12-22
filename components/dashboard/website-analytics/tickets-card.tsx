"use client";

import { Clock, MessageCircleReply, Ticket } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";
import { ANALYTICS_TICKETS_SERIES } from "@/data/website-analytics";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  new: {
    label: "New Tickets",
    color: "var(--chart-primary)",
  },
  open: {
    label: "Open Tickets",
    color: "color-mix(in oklab, var(--chart-primary) 25%, transparent)",
  },
} satisfies ChartConfig;

const TICKET_STATS = [
  { label: "New Tickets", value: "40", icon: Ticket },
  { label: "Open Tickets", value: "25", icon: Clock },
  { label: "Response Time", value: "1 Day", icon: MessageCircleReply },
] as const;

export function TicketsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Tickets</CardTitle>
        <CardDescription>Support requests this week</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-48"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={ANALYTICS_TICKETS_SERIES}
              dataKey="tickets"
              nameKey="status"
              innerRadius={66}
              outerRadius={84}
              paddingAngle={2}
              cornerRadius={3}
              strokeWidth={0}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) - 8}
                          className="fill-muted-foreground text-xs"
                        >
                          Completed
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 14}
                          className="fill-foreground font-display text-xl"
                        >
                          88%
                        </tspan>
                      </text>
                    );
                  }
                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <div className="divide-y border-t">
          {TICKET_STATS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 py-2.5 last:pb-0"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-4" />
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.label}
                </div>
                <div className="ms-auto text-sm font-medium tabular-nums">
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
