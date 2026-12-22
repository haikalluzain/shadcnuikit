"use client";

import { Label, Pie, PieChart } from "recharts";
import { RESERVATIONS_SLICES, RESERVATIONS_WEEK_SALES } from "@/data/hotel";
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
  confirmed: {
    label: "Confirmed",
    color: "var(--chart-primary)",
  },
  checkedIn: {
    label: "Checked in",
    color: "color-mix(in oklab, var(--chart-primary) 55%, transparent)",
  },
  checkedOut: {
    label: "Checked out",
    color: "color-mix(in oklab, var(--chart-primary) 22%, transparent)",
  },
} satisfies ChartConfig;

const chartData = RESERVATIONS_SLICES.map((slice) => ({
  name: slice.name,
  value: slice.value,
  fill: `var(--color-${slice.name})`,
}));

const totalReservations = RESERVATIONS_SLICES.reduce(
  (sum, item) => sum + item.value,
  0
);

export function ReservationsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservations</CardTitle>
        <CardDescription>Status of this week&apos;s bookings</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center gap-6">
          <ChartContainer
            config={chartConfig}
            className="aspect-square h-36 shrink-0"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={66}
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
                            y={(viewBox.cy ?? 0) - 8}
                            className="fill-muted-foreground text-xs"
                          >
                            Total
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy ?? 0) + 12}
                            className="fill-foreground font-display text-lg"
                          >
                            {totalReservations}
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

          <ul className="flex-1 space-y-2.5">
            {RESERVATIONS_SLICES.map((slice) => (
              <li key={slice.name} className="flex items-center gap-2 text-sm">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: chartConfig[slice.name].color }}
                />
                <span>{slice.label}</span>
                <span className="ms-auto font-medium tabular-nums">
                  {slice.value}
                </span>
                <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">
                  {slice.pct}%
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex items-baseline justify-between border-t pt-4">
          <span className="text-sm text-muted-foreground">
            Total sales this week
          </span>
          <span className="font-display text-xl tabular-nums">
            ${RESERVATIONS_WEEK_SALES.toLocaleString("en-US")}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
